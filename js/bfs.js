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

    function runBFS(grid) {
        const startedAt = performance.now();

        const visited = createMatrix(grid.rows, grid.cols, function () {
            return false;
        });

        const previous = createMatrix(grid.rows, grid.cols, function () {
            return null;
        });

        const queue = [];
        const visitedOrder = [];

        const start = grid.start;
        const exit = grid.exit;

        queue.push({
            row: start.row,
            col: start.col
        });

        visited[start.row][start.col] = true;

        let head = 0;
        let found = false;

        while (head < queue.length) {
            const current = queue[head];
            head++;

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

                if (!visited[next.row][next.col]) {
                    visited[next.row][next.col] = true;
                    previous[next.row][next.col] = {
                        row: current.row,
                        col: current.col
                    };

                    queue.push({
                        row: next.row,
                        col: next.col
                    });
                }
            }
        }

        const path = found ? reconstructPath(previous, start, exit) : [];
        const endedAt = performance.now();

        return {
            algorithm: "BFS",
            found: found,
            path: path,
            pathLength: path.length > 0 ? path.length - 1 : 0,
            totalCost: found ? grid.calculatePathCost(path) : Infinity,
            visitedNodes: visitedOrder.length,
            visitedOrder: visitedOrder,
            executionTimeMs: endedAt - startedAt
        };
    }

    window.runBFS = runBFS;
})();