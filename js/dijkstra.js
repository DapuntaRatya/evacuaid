(function () {
    function createMatrix(rows, cols, valueFactory) {
        const matrix = [];

        for (let row = 0; row < rows; row++) {
            const currentRow = [];

            for (let col = 0; col < cols; col++) {
                currentRow.push(valueFactory(row, col));
            }

            matrix.push(currentRow);
        }

        return matrix;
    }

    function isSameCell(a, b) {
        return a.row === b.row && a.col === b.col;
    }

    function reconstructPath(previous, start, exit) {
        const path = [];
        let current = {
            row: exit.row,
            col: exit.col
        };

        while (current !== null) {
            path.unshift({
                row: current.row,
                col: current.col
            });

            if (isSameCell(current, start)) {
                return path;
            }

            current = previous[current.row][current.col];
        }

        return [];
    }

    class MinHeap {
        constructor() {
            this.items = [];
        }

        isEmpty() {
            return this.items.length === 0;
        }

        push(item) {
            this.items.push(item);
            this.bubbleUp(this.items.length - 1);
        }

        pop() {
            if (this.items.length === 0) {
                return null;
            }

            if (this.items.length === 1) {
                return this.items.pop();
            }

            const min = this.items[0];
            this.items[0] = this.items.pop();
            this.bubbleDown(0);

            return min;
        }

        bubbleUp(index) {
            while (index > 0) {
                const parentIndex = Math.floor((index - 1) / 2);

                if (this.items[parentIndex].priority <= this.items[index].priority) {
                    break;
                }

                this.swap(parentIndex, index);
                index = parentIndex;
            }
        }

        bubbleDown(index) {
            const length = this.items.length;

            while (true) {
                const leftChild = index * 2 + 1;
                const rightChild = index * 2 + 2;
                let smallest = index;

                if (
                    leftChild < length &&
                    this.items[leftChild].priority < this.items[smallest].priority
                ) {
                    smallest = leftChild;
                }

                if (
                    rightChild < length &&
                    this.items[rightChild].priority < this.items[smallest].priority
                ) {
                    smallest = rightChild;
                }

                if (smallest === index) {
                    break;
                }

                this.swap(index, smallest);
                index = smallest;
            }
        }

        swap(a, b) {
            const temp = this.items[a];
            this.items[a] = this.items[b];
            this.items[b] = temp;
        }
    }

    function runDijkstra(grid) {
        const startedAt = performance.now();

        const distance = createMatrix(grid.rows, grid.cols, function () {
            return Infinity;
        });

        const settled = createMatrix(grid.rows, grid.cols, function () {
            return false;
        });

        const previous = createMatrix(grid.rows, grid.cols, function () {
            return null;
        });

        const visitedOrder = [];
        const heap = new MinHeap();

        const start = grid.start;
        const exit = grid.exit;

        distance[start.row][start.col] = 0;

        heap.push({
            row: start.row,
            col: start.col,
            priority: 0
        });

        let found = false;

        while (!heap.isEmpty()) {
            const current = heap.pop();

            if (settled[current.row][current.col]) {
                continue;
            }

            settled[current.row][current.col] = true;

            visitedOrder.push({
                row: current.row,
                col: current.col
            });

            if (current.row === exit.row && current.col === exit.col) {
                found = true;
                break;
            }

            const neighbors = grid.getNeighbors(current.row, current.col);

            for (let i = 0; i < neighbors.length; i++) {
                const next = neighbors[i];

                if (settled[next.row][next.col]) {
                    continue;
                }

                const newDistance =
                    distance[current.row][current.col] + grid.getMovementCost(next.row, next.col);

                if (newDistance < distance[next.row][next.col]) {
                    distance[next.row][next.col] = newDistance;

                    previous[next.row][next.col] = {
                        row: current.row,
                        col: current.col
                    };

                    heap.push({
                        row: next.row,
                        col: next.col,
                        priority: newDistance
                    });
                }
            }
        }

        const path = found ? reconstructPath(previous, start, exit) : [];
        const endedAt = performance.now();

        return {
            algorithm: "Dijkstra",
            found: found,
            path: path,
            pathLength: path.length > 0 ? path.length - 1 : 0,
            totalCost: found ? distance[exit.row][exit.col] : Infinity,
            visitedNodes: visitedOrder.length,
            visitedOrder: visitedOrder,
            executionTimeMs: endedAt - startedAt
        };
    }

    window.runDijkstra = runDijkstra;
})();