(function () {
    const CELL_TYPES = {
        NORMAL: {
            id: "normal",
            label: "Normal",
            cost: 1,
            passable: true
        },
        WALL: {
            id: "wall",
            label: "Wall",
            cost: Infinity,
            passable: false
        },
        FIRE: {
            id: "fire",
            label: "Fire",
            cost: Infinity,
            passable: false
        },
        SMOKE: {
            id: "smoke",
            label: "Smoke",
            cost: 3,
            passable: true
        },
        CROWD: {
            id: "crowd",
            label: "Crowd",
            cost: 5,
            passable: true
        }
    };

    function coordKey(row, col) {
        return row + "," + col;
    }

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

    class EvacuationGrid {
        constructor(rows, cols) {
            this.resize(rows || 20, cols || 20);
        }

        resize(rows, cols) {
            this.rows = Math.max(5, Math.min(35, Number(rows) || 20));
            this.cols = Math.max(5, Math.min(35, Number(cols) || 20));

            this.cells = createMatrix(this.rows, this.cols, function () {
                return CELL_TYPES.NORMAL.id;
            });

            this.start = {
                row: 0,
                col: 0
            };

            this.exit = {
                row: this.rows - 1,
                col: this.cols - 1
            };
        }

        resetAll() {
            for (let row = 0; row < this.rows; row++) {
                for (let col = 0; col < this.cols; col++) {
                    this.cells[row][col] = CELL_TYPES.NORMAL.id;
                }
            }

            this.start = {
                row: 0,
                col: 0
            };

            this.exit = {
                row: this.rows - 1,
                col: this.cols - 1
            };
        }

        inBounds(row, col) {
            return (
                row >= 0 &&
                row < this.rows &&
                col >= 0 &&
                col < this.cols
            );
        }

        isStart(row, col) {
            return this.start.row === row && this.start.col === col;
        }

        isExit(row, col) {
            return this.exit.row === row && this.exit.col === col;
        }

        isSpecialPoint(row, col) {
            return this.isStart(row, col) || this.isExit(row, col);
        }

        getType(row, col) {
            if (!this.inBounds(row, col)) {
                return CELL_TYPES.WALL.id;
            }

            return this.cells[row][col];
        }

        setType(row, col, type) {
            if (!this.inBounds(row, col)) {
                return false;
            }

            if (!this.isKnownType(type)) {
                return false;
            }

            if (this.isSpecialPoint(row, col)) {
                this.cells[row][col] = CELL_TYPES.NORMAL.id;
                return true;
            }

            this.cells[row][col] = type;
            return true;
        }

        isKnownType(type) {
            return Object.values(CELL_TYPES).some(function (cellType) {
                return cellType.id === type;
            });
        }

        setStart(row, col) {
            if (!this.inBounds(row, col)) {
                return false;
            }

            this.cells[row][col] = CELL_TYPES.NORMAL.id;

            this.start = {
                row: row,
                col: col
            };

            return true;
        }

        setExit(row, col) {
            if (!this.inBounds(row, col)) {
                return false;
            }

            this.cells[row][col] = CELL_TYPES.NORMAL.id;

            this.exit = {
                row: row,
                col: col
            };

            return true;
        }

        applyTool(row, col, tool) {
            if (!this.inBounds(row, col)) {
                return false;
            }

            if (tool === "start") {
                return this.setStart(row, col);
            }

            if (tool === "exit") {
                return this.setExit(row, col);
            }

            if (tool === "erase") {
                return this.setType(row, col, CELL_TYPES.NORMAL.id);
            }

            if (tool === "wall") {
                return this.setType(row, col, CELL_TYPES.WALL.id);
            }

            if (tool === "fire") {
                return this.setType(row, col, CELL_TYPES.FIRE.id);
            }

            if (tool === "smoke") {
                return this.setType(row, col, CELL_TYPES.SMOKE.id);
            }

            if (tool === "crowd") {
                return this.setType(row, col, CELL_TYPES.CROWD.id);
            }

            return false;
        }

        getCellConfig(row, col) {
            const type = this.getType(row, col);

            return Object.values(CELL_TYPES).find(function (cellType) {
                return cellType.id === type;
            }) || CELL_TYPES.NORMAL;
        }

        isPassable(row, col) {
            if (!this.inBounds(row, col)) {
                return false;
            }

            if (this.isSpecialPoint(row, col)) {
                return true;
            }

            return this.getCellConfig(row, col).passable;
        }

        getMovementCost(row, col) {
            if (!this.inBounds(row, col)) {
                return Infinity;
            }

            if (this.isSpecialPoint(row, col)) {
                return CELL_TYPES.NORMAL.cost;
            }

            return this.getCellConfig(row, col).cost;
        }

        getNeighbors(row, col) {
            const directions = [
                { row: -1, col: 0 },
                { row: 1, col: 0 },
                { row: 0, col: -1 },
                { row: 0, col: 1 }
            ];

            const neighbors = [];

            for (let i = 0; i < directions.length; i++) {
                const nextRow = row + directions[i].row;
                const nextCol = col + directions[i].col;

                if (this.isPassable(nextRow, nextCol)) {
                    neighbors.push({
                        row: nextRow,
                        col: nextCol,
                        cost: this.getMovementCost(nextRow, nextCol)
                    });
                }
            }

            return neighbors;
        }

        calculatePathCost(path) {
            if (!Array.isArray(path) || path.length === 0) {
                return Infinity;
            }

            let total = 0;

            for (let i = 1; i < path.length; i++) {
                total += this.getMovementCost(path[i].row, path[i].col);
            }

            return total;
        }
    }

    window.EVACUAID_CELL_TYPES = CELL_TYPES;
    window.EvacuationGrid = EvacuationGrid;
    window.evacuaidCoordKey = coordKey;
})();