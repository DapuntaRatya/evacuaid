(function () {
    class EvacuAidApp {
        constructor() {
            this.grid = new EvacuationGrid(20, 20);
            this.activeTool = "wall";
            this.cellElements = new Map();

            this.visualization = this.createEmptyVisualization();

            this.lastBfsResult = null;
            this.lastDijkstraResult = null;

            this.animationToken = 0;
            this.isAnimating = false;

            this.sampleMaps = this.createSampleMaps();

            this.cacheElements();
            this.bindEvents();
            this.updateSampleDescription();
            this.createGridDom();
            this.render();
        }

        createEmptyVisualization() {
            return {
                mode: "single",
                visitedKeys: new Set(),
                pathKeys: new Set(),
                bfsPathKeys: new Set(),
                dijkstraPathKeys: new Set(),
                animatedKey: null
            };
        }

        createSampleMaps() {
            return {
                smokeShortcut: {
                    name: "Smoke Shortcut Trap",
                    description: "Direct path is shorter but passes through smoke, while Dijkstra tends to choose a safer route.",
                    build: () => this.buildSmokeShortcutMap()
                },
                crowdMarket: {
                    name: "Crowd Market Detour",
                    description: "A crowded center creates a short but expensive route. BFS tends to cross it, while Dijkstra avoids it.",
                    build: () => this.buildCrowdMarketMap()
                },
                fireMaze: {
                    name: "Fire Maze Corridor",
                    description: "Fire and walls create a corridor-like maze with several weighted cells.",
                    build: () => this.buildFireMazeMap()
                },
                mixedDisaster: {
                    name: "Mixed Disaster Complex",
                    description: "Complex disaster map with walls, fire, smoke, and crowd areas for stronger BFS vs Dijkstra comparison.",
                    build: () => this.buildMixedDisasterMap()
                }
            };
        }

        cacheElements() {
            this.gridElement = document.getElementById("grid");

            this.rowsInput = document.getElementById("rowsInput");
            this.colsInput = document.getElementById("colsInput");
            this.applyGridSizeBtn = document.getElementById("applyGridSizeBtn");

            this.toolButtons = Array.from(document.querySelectorAll(".tool-btn"));

            this.runBfsBtn = document.getElementById("runBfsBtn");
            this.runDijkstraBtn = document.getElementById("runDijkstraBtn");
            this.compareBtn = document.getElementById("compareBtn");

            this.sampleMapBtn = document.getElementById("sampleMapBtn");
            this.sampleMapSelect = document.getElementById("sampleMapSelect");
            this.sampleMapDescription = document.getElementById("sampleMapDescription");

            this.clearPathBtn = document.getElementById("clearPathBtn");
            this.resetMapBtn = document.getElementById("resetMapBtn");

            this.statusText = document.getElementById("statusText");

            this.resultAlgorithm = document.getElementById("resultAlgorithm");
            this.resultFound = document.getElementById("resultFound");
            this.resultPathLength = document.getElementById("resultPathLength");
            this.resultTotalCost = document.getElementById("resultTotalCost");
            this.resultVisitedNodes = document.getElementById("resultVisitedNodes");
            this.resultTime = document.getElementById("resultTime");

            this.comparisonElements = {
                bfsFound: document.getElementById("cmpBfsFound"),
                dijkstraFound: document.getElementById("cmpDijkstraFound"),

                bfsPathLength: document.getElementById("cmpBfsPathLength"),
                dijkstraPathLength: document.getElementById("cmpDijkstraPathLength"),

                bfsCost: document.getElementById("cmpBfsCost"),
                dijkstraCost: document.getElementById("cmpDijkstraCost"),

                bfsVisited: document.getElementById("cmpBfsVisited"),
                dijkstraVisited: document.getElementById("cmpDijkstraVisited"),

                bfsTime: document.getElementById("cmpBfsTime"),
                dijkstraTime: document.getElementById("cmpDijkstraTime")
            };
        }

        bindEvents() {
            this.applyGridSizeBtn.addEventListener("click", () => {
                this.applyGridSize();
            });

            this.toolButtons.forEach((button) => {
                button.addEventListener("click", () => {
                    this.setActiveTool(button.dataset.tool);
                });
            });

            this.runBfsBtn.addEventListener("click", () => {
                this.runAlgorithmWithAnimation("bfs");
            });

            this.runDijkstraBtn.addEventListener("click", () => {
                this.runAlgorithmWithAnimation("dijkstra");
            });

            this.compareBtn.addEventListener("click", () => {
                this.compareAlgorithms();
            });

            this.sampleMapBtn.addEventListener("click", () => {
                this.loadSampleMap();
            });

            if (this.sampleMapSelect) {
                this.sampleMapSelect.addEventListener("change", () => {
                    this.updateSampleDescription();
                });
            }

            this.clearPathBtn.addEventListener("click", () => {
                this.clearVisualization();
                this.setStatus("Visualization cleared.");
            });

            this.resetMapBtn.addEventListener("click", () => {
                this.cancelAnimation();
                this.grid.resetAll();
                this.clearAllResults();
                this.createGridDom();
                this.render();
                this.setStatus("Map has been reset.");
            });

            let isPointerDown = false;

            this.gridElement.addEventListener("pointerdown", (event) => {
                const cell = event.target.closest(".grid-cell");

                if (!cell) {
                    return;
                }

                isPointerDown = true;
                this.paintFromCellElement(cell);
                event.preventDefault();
            });

            this.gridElement.addEventListener("pointerover", (event) => {
                if (!isPointerDown) {
                    return;
                }

                if (this.activeTool === "start" || this.activeTool === "exit") {
                    return;
                }

                const cell = event.target.closest(".grid-cell");

                if (!cell) {
                    return;
                }

                this.paintFromCellElement(cell);
            });

            window.addEventListener("pointerup", () => {
                isPointerDown = false;
            });
        }

        applyGridSize() {
            const rows = Number(this.rowsInput.value);
            const cols = Number(this.colsInput.value);

            this.cancelAnimation();
            this.grid.resize(rows, cols);
            this.clearAllResults();
            this.createGridDom();
            this.render();

            this.setStatus("Grid size updated to " + this.grid.rows + " x " + this.grid.cols + ".");
        }

        setActiveTool(tool) {
            this.activeTool = tool;

            this.toolButtons.forEach((button) => {
                button.classList.toggle("active", button.dataset.tool === tool);
            });

            this.setStatus("Active tool: " + this.formatToolName(tool) + ".");
        }

        formatToolName(tool) {
            const names = {
                wall: "Wall",
                fire: "Fire",
                smoke: "Smoke",
                crowd: "Crowd",
                start: "Start Point",
                exit: "Exit Point",
                erase: "Erase"
            };

            return names[tool] || tool;
        }

        createGridDom() {
            this.cellElements.clear();
            this.gridElement.innerHTML = "";
            this.gridElement.style.gridTemplateColumns = "repeat(" + this.grid.cols + ", var(--cell-size))";

            for (let row = 0; row < this.grid.rows; row++) {
                for (let col = 0; col < this.grid.cols; col++) {
                    const cell = document.createElement("button");

                    cell.type = "button";
                    cell.className = "grid-cell";
                    cell.dataset.row = String(row);
                    cell.dataset.col = String(col);

                    const key = evacuaidCoordKey(row, col);
                    this.cellElements.set(key, cell);

                    this.gridElement.appendChild(cell);
                }
            }
        }

        paintFromCellElement(cellElement) {
            const row = Number(cellElement.dataset.row);
            const col = Number(cellElement.dataset.col);

            const changed = this.grid.applyTool(row, col, this.activeTool);

            if (changed) {
                this.cancelAnimation();
                this.clearVisualizationWithoutStatus();
                this.render();

                const toolName = this.formatToolName(this.activeTool);
                this.setStatus(toolName + " applied at row " + (row + 1) + ", column " + (col + 1) + ".");
            }
        }

        runAlgorithmWithAnimation(type) {
            this.cancelAnimation();
            this.resetVisualizationOnly();
            this.render();

            let result = null;

            if (type === "bfs") {
                result = runBFS(this.grid);
                this.lastBfsResult = result;
            }

            if (type === "dijkstra") {
                result = runDijkstra(this.grid);
                this.lastDijkstraResult = result;
            }

            if (!result) {
                return;
            }

            this.renderResult(result);
            this.renderComparison();

            const token = this.startAnimationSession();

            this.animateResult(result, token);
        }

        startAnimationSession() {
            this.animationToken += 1;
            this.isAnimating = true;
            return this.animationToken;
        }

        cancelAnimation() {
            this.animationToken += 1;
            this.isAnimating = false;
        }

        async animateResult(result, token) {
            this.resetVisualizationOnly();

            this.visualization.mode = "single";
            this.visualization.visitedKeys = new Set();
            this.visualization.pathKeys = new Set();

            this.setStatus(result.algorithm + " is scanning reachable nodes...");
            this.render();

            const visitedDelay = this.getVisitedAnimationDelay(result.visitedOrder.length);
            const pathDelay = this.getPathAnimationDelay(result.path.length);

            for (let i = 0; i < result.visitedOrder.length; i++) {
                if (token !== this.animationToken) {
                    return;
                }

                const cell = result.visitedOrder[i];
                const key = evacuaidCoordKey(cell.row, cell.col);

                this.visualization.visitedKeys.add(key);
                this.visualization.animatedKey = key;

                this.render();

                await this.sleep(visitedDelay);
            }

            if (token !== this.animationToken) {
                return;
            }

            this.visualization.animatedKey = null;

            if (!result.found) {
                this.isAnimating = false;
                this.setStatus(result.algorithm + " could not find any valid path.");
                this.render();
                return;
            }

            this.setStatus(result.algorithm + " found the exit. Connecting final route...");

            for (let i = 0; i < result.path.length; i++) {
                if (token !== this.animationToken) {
                    return;
                }

                const cell = result.path[i];
                const key = evacuaidCoordKey(cell.row, cell.col);

                this.visualization.pathKeys.add(key);
                this.visualization.animatedKey = key;

                this.render();

                await this.sleep(pathDelay);
            }

            if (token !== this.animationToken) {
                return;
            }

            this.visualization.animatedKey = null;
            this.isAnimating = false;

            this.setStatus(
                result.algorithm +
                " found a path with total cost " +
                this.formatCost(result.totalCost) +
                ". Execution time shown is the real algorithm time, not animation time."
            );

            this.render();
        }

        getVisitedAnimationDelay(visitedCount) {
            if (visitedCount <= 80) {
                return 18;
            }

            if (visitedCount <= 200) {
                return 10;
            }

            if (visitedCount <= 500) {
                return 6;
            }

            return 3;
        }

        getPathAnimationDelay(pathLength) {
            if (pathLength <= 20) {
                return 36;
            }

            if (pathLength <= 60) {
                return 22;
            }

            return 14;
        }

        sleep(ms) {
            return new Promise((resolve) => {
                setTimeout(resolve, ms);
            });
        }

        compareAlgorithms() {
            this.cancelAnimation();
            this.resetVisualizationOnly();

            const bfsResult = runBFS(this.grid);
            const dijkstraResult = runDijkstra(this.grid);

            this.lastBfsResult = bfsResult;
            this.lastDijkstraResult = dijkstraResult;

            const bfsPathKeys = new Set();
            const dijkstraPathKeys = new Set();

            if (bfsResult.found) {
                bfsResult.path.forEach((cell) => {
                    bfsPathKeys.add(evacuaidCoordKey(cell.row, cell.col));
                });
            }

            if (dijkstraResult.found) {
                dijkstraResult.path.forEach((cell) => {
                    dijkstraPathKeys.add(evacuaidCoordKey(cell.row, cell.col));
                });
            }

            this.visualization = {
                mode: "compare",
                visitedKeys: new Set(),
                pathKeys: new Set(),
                bfsPathKeys: bfsPathKeys,
                dijkstraPathKeys: dijkstraPathKeys,
                animatedKey: null
            };

            this.renderComparison();

            if (dijkstraResult.found) {
                this.renderResult(dijkstraResult);
            } else {
                this.renderResult(bfsResult);
            }

            this.render();

            if (bfsResult.found || dijkstraResult.found) {
                this.setStatus(
                    "Comparison completed. Dijkstra path is green, BFS path is blue. If both use the same cell, Dijkstra color is shown."
                );
            } else {
                this.setStatus("Comparison completed. No valid path was found.");
            }
        }

        clearVisualization() {
            this.cancelAnimation();
            this.resetVisualizationOnly();
            this.render();
        }

        clearVisualizationWithoutStatus() {
            this.resetVisualizationOnly();
        }

        resetVisualizationOnly() {
            this.visualization = this.createEmptyVisualization();
        }

        clearAllResults() {
            this.cancelAnimation();
            this.resetVisualizationOnly();

            this.lastBfsResult = null;
            this.lastDijkstraResult = null;

            this.renderResult(null);
            this.renderComparison();
        }

        render() {
            for (let row = 0; row < this.grid.rows; row++) {
                for (let col = 0; col < this.grid.cols; col++) {
                    const key = evacuaidCoordKey(row, col);
                    const cell = this.cellElements.get(key);

                    if (!cell) {
                        continue;
                    }

                    const type = this.grid.getType(row, col);
                    const isStart = this.grid.isStart(row, col);
                    const isExit = this.grid.isExit(row, col);

                    const isAnimatedKey = this.visualization.animatedKey === key;

                    cell.className = "grid-cell type-" + type;
                    cell.textContent = "";

                    if (this.visualization.mode === "compare") {
                        const isBfsPath = this.visualization.bfsPathKeys.has(key);
                        const isDijkstraPath = this.visualization.dijkstraPathKeys.has(key);

                        if (isDijkstraPath && isBfsPath) {
                            cell.classList.add("path-overlap");
                        } else if (isDijkstraPath) {
                            cell.classList.add("path-dijkstra");
                        } else if (isBfsPath) {
                            cell.classList.add("path-bfs");
                        }
                    } else {
                        const isVisited = this.visualization.visitedKeys.has(key);
                        const isPath = this.visualization.pathKeys.has(key);

                        if (isVisited) {
                            cell.classList.add("visited");
                        }

                        if (isPath) {
                            cell.classList.add("path");
                        }

                        if (isAnimatedKey && isPath) {
                            cell.classList.add("animating-path");
                        } else if (isAnimatedKey && isVisited) {
                            cell.classList.add("animating-visited");
                        }
                    }

                    if (isStart) {
                        cell.classList.add("point-start");
                        cell.textContent = "S";
                    }

                    if (isExit) {
                        cell.classList.add("point-exit");
                        cell.textContent = isStart ? "S/E" : "E";
                    }

                    if (!isStart && !isExit) {
                        if (type === "fire") {
                            cell.textContent = "F";
                        } else if (type === "smoke") {
                            cell.textContent = "SM";
                        } else if (type === "crowd") {
                            cell.textContent = "C";
                        }
                    }

                    cell.title = this.getCellTitle(row, col);
                    cell.setAttribute("aria-label", cell.title);
                }
            }
        }

        getCellTitle(row, col) {
            if (this.grid.isStart(row, col) && this.grid.isExit(row, col)) {
                return "Start and Exit at row " + (row + 1) + ", column " + (col + 1);
            }

            if (this.grid.isStart(row, col)) {
                return "Start at row " + (row + 1) + ", column " + (col + 1);
            }

            if (this.grid.isExit(row, col)) {
                return "Exit at row " + (row + 1) + ", column " + (col + 1);
            }

            const config = this.grid.getCellConfig(row, col);

            return (
                config.label +
                " cell at row " +
                (row + 1) +
                ", column " +
                (col + 1) +
                ". Cost: " +
                this.formatCost(config.cost)
            );
        }

        renderResult(result) {
            if (!result) {
                this.resultAlgorithm.textContent = "-";
                this.resultFound.textContent = "-";
                this.resultPathLength.textContent = "-";
                this.resultTotalCost.textContent = "-";
                this.resultVisitedNodes.textContent = "-";
                this.resultTime.textContent = "-";
                return;
            }

            this.resultAlgorithm.textContent = result.algorithm;
            this.resultFound.textContent = result.found ? "Yes" : "No";
            this.resultPathLength.textContent = result.found ? String(result.pathLength) : "-";
            this.resultTotalCost.textContent = result.found ? this.formatCost(result.totalCost) : "-";
            this.resultVisitedNodes.textContent = String(result.visitedNodes);
            this.resultTime.textContent = this.formatTime(result.executionTimeMs);
        }

        renderComparison() {
            this.renderComparisonForAlgorithm("bfs", this.lastBfsResult);
            this.renderComparisonForAlgorithm("dijkstra", this.lastDijkstraResult);
        }

        renderComparisonForAlgorithm(type, result) {
            const prefix = type === "bfs" ? "bfs" : "dijkstra";

            const elements = {
                found: this.comparisonElements[prefix + "Found"],
                pathLength: this.comparisonElements[prefix + "PathLength"],
                cost: this.comparisonElements[prefix + "Cost"],
                visited: this.comparisonElements[prefix + "Visited"],
                time: this.comparisonElements[prefix + "Time"]
            };

            if (!result) {
                elements.found.textContent = "-";
                elements.pathLength.textContent = "-";
                elements.cost.textContent = "-";
                elements.visited.textContent = "-";
                elements.time.textContent = "-";
                return;
            }

            elements.found.textContent = result.found ? "Yes" : "No";
            elements.pathLength.textContent = result.found ? String(result.pathLength) : "-";
            elements.cost.textContent = result.found ? this.formatCost(result.totalCost) : "-";
            elements.visited.textContent = String(result.visitedNodes);
            elements.time.textContent = this.formatTime(result.executionTimeMs);
        }

        formatCost(value) {
            if (!Number.isFinite(value)) {
                return "∞";
            }

            return String(value);
        }

        formatTime(ms) {
            return ms.toFixed(3) + " ms";
        }

        setStatus(message) {
            this.statusText.textContent = message;
        }

        updateSampleDescription() {
            if (!this.sampleMapSelect || !this.sampleMapDescription) {
                return;
            }

            const selectedId = this.sampleMapSelect.value;
            const map = this.sampleMaps[selectedId];

            if (!map) {
                return;
            }

            this.sampleMapDescription.textContent = map.description;
        }

        loadSampleMap() {
            this.cancelAnimation();

            const selectedId = this.sampleMapSelect ? this.sampleMapSelect.value : "smokeShortcut";
            const map = this.sampleMaps[selectedId] || this.sampleMaps.smokeShortcut;

            if (this.grid.rows < 20 || this.grid.cols < 20) {
                this.grid.resize(Math.max(20, this.grid.rows), Math.max(20, this.grid.cols));
                this.rowsInput.value = String(this.grid.rows);
                this.colsInput.value = String(this.grid.cols);
            } else {
                this.grid.resetAll();
            }

            map.build();

            this.clearAllResults();
            this.createGridDom();
            this.render();

            this.setStatus(map.name + " loaded.");
        }

        setSampleCell(row, col, type) {
            if (!this.grid.inBounds(row, col)) {
                return;
            }

            if (this.grid.isStart(row, col) || this.grid.isExit(row, col)) {
                return;
            }

            this.grid.setType(row, col, type);
        }

        setSampleRect(rowStart, rowEnd, colStart, colEnd, type) {
            const r1 = Math.max(0, Math.min(rowStart, rowEnd));
            const r2 = Math.min(this.grid.rows - 1, Math.max(rowStart, rowEnd));
            const c1 = Math.max(0, Math.min(colStart, colEnd));
            const c2 = Math.min(this.grid.cols - 1, Math.max(colStart, colEnd));

            for (let row = r1; row <= r2; row++) {
                for (let col = c1; col <= c2; col++) {
                    this.setSampleCell(row, col, type);
                }
            }
        }

        buildSmokeShortcutMap() {
            const rows = this.grid.rows;
            const cols = this.grid.cols;

            const midRow = Math.floor(rows / 2);

            this.grid.resetAll();
            this.grid.setStart(midRow, 1);
            this.grid.setExit(midRow, cols - 2);

            for (let col = 2; col <= cols - 3; col++) {
                this.setSampleCell(midRow, col, EVACUAID_CELL_TYPES.SMOKE.id);
            }

            for (let col = 5; col <= cols - 6; col++) {
                this.setSampleCell(midRow - 1, col, EVACUAID_CELL_TYPES.CROWD.id);
                this.setSampleCell(midRow + 1, col, EVACUAID_CELL_TYPES.CROWD.id);
            }

            for (let row = midRow - 3; row <= midRow + 3; row++) {
                this.setSampleCell(row, Math.floor(cols / 2), EVACUAID_CELL_TYPES.SMOKE.id);
            }

            for (let col = 3; col <= cols - 4; col++) {
                if (col % 4 === 0) {
                    this.setSampleCell(midRow - 2, col, EVACUAID_CELL_TYPES.WALL.id);
                    this.setSampleCell(midRow + 2, col, EVACUAID_CELL_TYPES.WALL.id);
                }
            }
        }

        buildCrowdMarketMap() {
            const rows = this.grid.rows;
            const cols = this.grid.cols;

            const midRow = Math.floor(rows / 2);

            this.grid.resetAll();
            this.grid.setStart(midRow, 1);
            this.grid.setExit(midRow, cols - 2);

            this.setSampleRect(midRow - 3, midRow + 3, 5, cols - 6, EVACUAID_CELL_TYPES.CROWD.id);

            for (let row = midRow - 4; row <= midRow + 4; row++) {
                this.setSampleCell(row, 4, EVACUAID_CELL_TYPES.WALL.id);
                this.setSampleCell(row, cols - 5, EVACUAID_CELL_TYPES.WALL.id);
            }

            this.setSampleCell(midRow, 4, EVACUAID_CELL_TYPES.NORMAL.id);
            this.setSampleCell(midRow, cols - 5, EVACUAID_CELL_TYPES.NORMAL.id);

            for (let col = 6; col <= cols - 7; col += 2) {
                this.setSampleCell(midRow - 1, col, EVACUAID_CELL_TYPES.SMOKE.id);
                this.setSampleCell(midRow + 1, col, EVACUAID_CELL_TYPES.SMOKE.id);
            }

            for (let col = 2; col <= cols - 3; col++) {
                if (col % 5 === 0) {
                    this.setSampleCell(2, col, EVACUAID_CELL_TYPES.FIRE.id);
                    this.setSampleCell(rows - 3, col, EVACUAID_CELL_TYPES.FIRE.id);
                }
            }
        }

        buildFireMazeMap() {
            const rows = this.grid.rows;
            const cols = this.grid.cols;

            this.grid.resetAll();
            this.grid.setStart(rows - 2, 1);
            this.grid.setExit(1, cols - 2);

            for (let col = 2; col <= cols - 3; col++) {
                if (col !== 4 && col !== cols - 5) {
                    this.setSampleCell(3, col, EVACUAID_CELL_TYPES.FIRE.id);
                }
            }

            for (let col = 2; col <= cols - 3; col++) {
                if (col !== Math.floor(cols / 2)) {
                    this.setSampleCell(rows - 4, col, EVACUAID_CELL_TYPES.WALL.id);
                }
            }

            for (let row = 4; row <= rows - 5; row++) {
                if (row !== Math.floor(rows / 2)) {
                    this.setSampleCell(row, 5, EVACUAID_CELL_TYPES.WALL.id);
                    this.setSampleCell(row, cols - 6, EVACUAID_CELL_TYPES.WALL.id);
                }
            }

            this.setSampleRect(5, 8, 7, 10, EVACUAID_CELL_TYPES.SMOKE.id);
            this.setSampleRect(rows - 9, rows - 6, cols - 11, cols - 8, EVACUAID_CELL_TYPES.CROWD.id);

            for (let row = 6; row <= rows - 7; row += 2) {
                this.setSampleCell(row, Math.floor(cols / 2), EVACUAID_CELL_TYPES.SMOKE.id);
            }
        }

        buildMixedDisasterMap() {
            const rows = this.grid.rows;
            const cols = this.grid.cols;

            const midRow = Math.floor(rows / 2);
            const midCol = Math.floor(cols / 2);

            this.grid.resetAll();
            this.grid.setStart(rows - 2, 1);
            this.grid.setExit(1, cols - 2);

            for (let row = 1; row <= rows - 2; row++) {
                if (row !== Math.floor(rows * 0.28) && row !== Math.floor(rows * 0.68)) {
                    this.setSampleCell(row, midCol, EVACUAID_CELL_TYPES.WALL.id);
                }
            }

            for (let col = 2; col <= cols - 3; col++) {
                if (col !== Math.floor(cols * 0.25) && col !== Math.floor(cols * 0.75)) {
                    this.setSampleCell(midRow, col, EVACUAID_CELL_TYPES.FIRE.id);
                }
            }

            this.setSampleRect(2, 6, 2, 6, EVACUAID_CELL_TYPES.SMOKE.id);
            this.setSampleRect(rows - 7, rows - 3, cols - 7, cols - 3, EVACUAID_CELL_TYPES.SMOKE.id);

            this.setSampleRect(3, 7, cols - 9, cols - 4, EVACUAID_CELL_TYPES.CROWD.id);
            this.setSampleRect(rows - 8, rows - 4, 3, 8, EVACUAID_CELL_TYPES.CROWD.id);

            for (let row = 2; row <= rows - 3; row++) {
                if (row % 4 === 0) {
                    this.setSampleCell(row, 3, EVACUAID_CELL_TYPES.WALL.id);
                    this.setSampleCell(row, cols - 4, EVACUAID_CELL_TYPES.WALL.id);
                }
            }

            for (let col = 4; col <= cols - 5; col++) {
                if (col % 5 === 0) {
                    this.setSampleCell(5, col, EVACUAID_CELL_TYPES.FIRE.id);
                    this.setSampleCell(rows - 6, col, EVACUAID_CELL_TYPES.FIRE.id);
                }
            }
        }
    }

    window.addEventListener("DOMContentLoaded", function () {
        new EvacuAidApp();
    });
})();