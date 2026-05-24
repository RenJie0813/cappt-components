import type { UniqueIdentifier } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { TreeItem } from '.';

export const treeUtil = {
  IOS: typeof navigator != 'undefined' && /iPad|iPhone|iPod/.test(navigator.platform),
  getDragDepth(offset: number, indentationWidth: number) {
    return Math.round(offset / indentationWidth);
  },
  getMaxDepth(items, previousItem) {
    if (previousItem) {
      let depth = this.getDepth(items, previousItem);
      if (!previousItem.isLeaf) return depth + 1;
      return depth;
    }
    return 0;
  },
  getMinDepth(items, nextItem) {
    if (nextItem) return this.getDepth(items, nextItem);
    return 0;
  },
  getProjection(
    items: TreeItem[],
    activeId: UniqueIdentifier,
    overId: UniqueIdentifier,
    dragOffset: number,
    indentationWidth: number,
  ) {
    const overItemIndex = items.findIndex(({ id }) => id === overId);
    const activeItemIndex = items.findIndex(({ id }) => id === activeId);
    const activeItem = items[activeItemIndex];
    const newItems = arrayMove(items, activeItemIndex, overItemIndex);
    const previousItem = newItems[overItemIndex - 1];
    const nextItem = newItems[overItemIndex + 1];
    const dragDepth = this.getDragDepth(dragOffset, indentationWidth);
    let projectedDepth = this.getDepth(items, activeItem) + dragDepth;
    const maxDepth = this.getMaxDepth(items, previousItem);
    const minDepth = this.getMinDepth(items, nextItem);
    if (projectedDepth >= maxDepth) projectedDepth = maxDepth;
    else if (projectedDepth < minDepth) projectedDepth = minDepth;
    return {
      depth: projectedDepth,
      maxDepth,
      minDepth,
      parentId: this.getParentIdByDepth(newItems, overItemIndex, projectedDepth),
    };
  },
  getParentIdByDepth(items: TreeItem[], index, depth) {
    const previousItem = items[index - 1];
    const previousDepth = this.getDepth(items, previousItem);
    if (depth === 0 || !previousItem) {
      return null;
    }
    if (depth === previousDepth) {
      return previousItem.parentId;
    }
    if (depth > previousDepth) {
      return previousItem.id;
    }
    const parentId = items
      .slice(0, index)
      .reverse()
      .find((it) => treeUtil.getDepth(items, it) === depth)?.parentId;
    return parentId ?? null;
  },
  getChildCount(items: TreeItem[], id: UniqueIdentifier) {
    const ids = [id];
    return items.reduce((pv, it) => {
      if (it.parentId && ids.includes(it.parentId)) {
        ids.push(it.id);
        return pv + 1;
      }
      return pv;
    }, 0);
  },
  getSiblingCount(items: TreeItem[], id: UniqueIdentifier) {
    const item = items.find((it) => it.id === id);
    if (!item) return 0;
    return items.filter((it) => it.parentId === item.parentId && it.id !== id).length;
  },
  // 是否是第一个/最后一个兄弟元素
  isSiblingBoundary(items: TreeItem[], id: UniqueIdentifier, first?: boolean) {
    const item = items.find((it) => it.id === id);
    const siblings = items.filter((it) => it.parentId === item.parentId);
    if (first) return siblings[0]?.id === id;
    return siblings[siblings.length - 1]?.id === id;
  },
  getBoundaryChild(items: TreeItem[], id: UniqueIdentifier, first?: boolean) {
    const siblings = items.filter((it) => it.parentId === id);
    if (!siblings.length) return null;
    return first ? siblings[0] : siblings[siblings.length - 1];
  },
  // 判断元素能否上/下移动， 能移动则返回移动函数
  canMoveItem(items: TreeItem[], value: TreeItem, direction: 'up' | 'down'): () => TreeItem[] | null {
    const isSiblingBoundary = treeUtil.isSiblingBoundary(items, value.id, direction === 'up');
    const depth = treeUtil.getDepth(items, value);
    // 处于兄弟元素边界时
    if (isSiblingBoundary) {
      // 只允许深度为1的元素跨级移动
      if (depth !== 1) return null;
      // 此时元素处于上/下边界, 获取其父级的相邻兄弟节点
      const parentSibling = treeUtil.getSibling(items, value.parentId, direction === 'up');
      // 第一种情况， 父级没有相邻兄弟节点，说明已经是最顶层/最底层了，不能再移动
      if (!parentSibling) return null;

      // 第二种情况， 有父级的相邻兄弟节点
      // 先获取相邻上/下父级的边界孩子节点, 注意此处 direction 取反, 即：
      // 跨级元素处于上边界， 则获取父级的上一个兄弟节点的最后一个孩子节点；跨级元素处于下边界， 则获取父级的下一个兄弟节点的第一个孩子节点
      // 两者逻辑相同
      // const parentSiblingBoundaryChild = this.getBoundaryChild(items, parentSibling?.id, direction !== 'up');
      // 如果没有孩子节点， 说明父级是叶子节点， 直接移动到父级后/前面
      // if (!parentSiblingBoundaryChild) {
      //   return () =>
      //     treeUtil.moveTree(items, value.id, direction === 'up' ? value.parentId : parentSibling.id, parentSibling.id);
      // }
      // 如果有孩子节点， 说明父级不是叶子节点， 移动到其最后/第一个孩子节点后/前面
      // return () =>
      //   treeUtil.moveTree(items, value.id, direction === 'up' ? value.parentId : parentSibling.id, parentSibling.id);

      return () =>
        treeUtil.moveTree(items, value.id, direction === 'up' ? value.parentId : parentSibling.id, parentSibling.id);
    } else {
      return () => {
        const targetOutlineItemIndex = items.findIndex((item) => item.id === value.id) + (direction === 'up' ? -1 : 1);
        const targetOutlineItem = items[targetOutlineItemIndex];
        const currentOutlineItemIndex = items.findIndex((item) => item.id === value.id);

        if (
          (direction == 'up' && currentOutlineItemIndex == 0) ||
          (direction == 'down' && currentOutlineItemIndex == items.length - 1) ||
          !targetOutlineItem
        )
          return null;

        if (value.parentId !== targetOutlineItem?.parentId) {
          let nearbySibling = treeUtil.getSibling(items, value.id, direction === 'up');
          if (!nearbySibling) return null;
          if (!nearbySibling?.collapsed && direction === 'down') {
            const nearbySiblingLastChild = treeUtil.getBoundaryChild(items, nearbySibling.id);
            // 如果下方相邻元素有子元素，则移动到其最后一个子元素后面
            if (nearbySiblingLastChild) nearbySibling = nearbySiblingLastChild;
            return treeUtil.moveTree(items, value.id, nearbySibling.id, value.parentId);
          }
          return treeUtil.moveTree(items, value.id, nearbySibling.id, nearbySibling.parentId);
        }

        return treeUtil.moveTree(items, value.id, targetOutlineItem.id, targetOutlineItem.parentId);
      };
    }
  },
  // 获取相邻兄弟元素
  getSibling(items: TreeItem[], id: UniqueIdentifier, prev?: boolean) {
    const item = items.find((it) => it.id === id);
    const siblings = items.filter((it) => it.parentId === item.parentId);
    const index = siblings.findIndex((it) => it.id === id);
    if (prev) {
      if (index > 0) return siblings[index - 1];
    } else {
      if (index < siblings.length - 1) return siblings[index + 1];
    }
    return null;
  },
  removeChildrenOf(items: TreeItem[], ids: UniqueIdentifier[]) {
    const excludeParentIds = [...ids];
    return items.filter((item) => {
      if (item.parentId && excludeParentIds.includes(item.parentId)) {
        excludeParentIds.push(item.id);
        return false;
      }
      return true;
    });
  },
  sortFlattenedTree(items: TreeItem[], parentId = null, roots = null) {
    const roots_ = items.filter((it) => it.parentId == parentId);
    if (roots) {
      const index = roots.findIndex((it) => it.id == parentId);
      roots.splice(index + 1, 0, ...roots_);
    } else {
      roots = roots_;
    }
    roots_.forEach((it) => {
      this.sortFlattenedTree(items, it.id, roots);
    });
    return roots;
  },
  intentTree(items: TreeItem[], item: TreeItem, depth) {
    const index = items.findIndex(({ id }) => id === item.id);
    const maxDepth = this.getMaxDepth(items, items[index - 1]);
    const minDepth = this.getMinDepth(items, items[index + 1 + this.getChildCount(items, item.id)]);
    let itemDepth = this.getDepth(items, item) + depth;
    if (itemDepth > maxDepth) itemDepth = maxDepth;
    else if (itemDepth < minDepth) itemDepth = minDepth;
    const newParentId = this.getParentIdByDepth(items, index, itemDepth);
    const newItems = [...items];
    newItems[index] = { ...items[index], parentId: newParentId };
    return newItems;
  },
  //获取当前所在深度
  getDepth(items: TreeItem[], item: TreeItem) {
    if (!item) return -1;
    return (
      items
        .slice(
          0,
          items.findIndex((it) => it.id == item.id),
        )
        .reverse()
        .reduce(
          (pv, it) => {
            if (pv[0] == it.id) pv.unshift(it.parentId);
            return pv;
          },
          [item.parentId],
        ).length - 1
    );
  },
  moveTree(items: TreeItem[], from, to, parentId = null) {
    const clonedItems: TreeItem[] = [...items];
    const activeIndex = clonedItems.findIndex(({ id }) => id === from);
    if (from != to) {
      const activeCount = treeUtil.getChildCount(clonedItems, from) + 1;
      let overIndex = clonedItems.findIndex(({ id }) => id === to);
      //从上往下拖的情况
      if (activeIndex < overIndex) {
        if (clonedItems[overIndex].collapsed) overIndex = overIndex + treeUtil.getChildCount(clonedItems, to);
        overIndex = overIndex - activeCount + 1;
      }
      const actives = clonedItems.splice(activeIndex, activeCount);
      clonedItems.splice(overIndex, 0, ...actives);
    }
    const finalIndex = clonedItems.findIndex(({ id }) => id === from);
    clonedItems[finalIndex] = { ...clonedItems[finalIndex], parentId };
    return clonedItems;
  },
  //计算总深度
  countDepth(items: TreeItem[], id) {
    const index = items.findIndex((it) => it.id == id);
    const childItems = items.slice(index, index + this.getChildCount(items, id) + 1);
    return childItems.reduce((pv, it) => {
      const depth = treeUtil.getDepth(childItems, it);
      if (depth > pv) pv = depth;
      return pv;
    }, 0);
  },
  //自增id
  incrementId(items) {
    return items.reduce((pv, it: any) => (it.id > pv ? it.id : pv), 1) + 1;
  },
};
