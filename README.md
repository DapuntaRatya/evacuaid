<div align="center">

# EvacuAid

### Web-Based Emergency Evacuation Route Planner using BFS and Dijkstra's Algorithm

EvacuAid is a web application that simulates route planning in an emergency evacuation scenario.  
The application models a building or area as a weighted grid, then compares how **Breadth-First Search (BFS)** and **Dijkstra's Algorithm** find a path from a start point to an exit point.

</div>

---

## Profile

<table>
  <tr>
    <th align="left" width="180">Name</th>
    <td>Dapunta Adyapaksi Ratyanasja</td>
  </tr>
  <tr>
    <th align="left">Student ID</th>
    <td>5025231187</td>
  </tr>
  <tr>
    <th align="left">Subject</th>
    <td>Design &amp; Analysis of Algorithms</td>
  </tr>
  <tr>
    <th align="left">Class</th>
    <td>D</td>
  </tr>
</table>

---

## Project Information

<table>
  <tr>
    <th align="left" width="180">Project</th>
    <td>EvacuAid</td>
  </tr>
  <tr>
    <th align="left">Description</th>
    <td>Web-based emergency evacuation route planner</td>
  </tr>
  <tr>
    <th align="left">Algorithm</th>
    <td>Dijkstra &amp; BFS</td>
  </tr>
  <tr>
    <th align="left">Github</th>
    <td><a href="https://github.com/dapunta/evacuaid">github.com/dapunta/evacuaid</a></td>
  </tr>
  <tr>
    <th align="left">Github (Alternate)</th>
    <td><a href="https://github.com/dapuntaratya/evacuaid">github.com/dapuntaratya/evacuaid</a></td>
  </tr>
  <tr>
    <th align="left">Demo</th>
    <td><a href="https://dapuntaratya.com/tugas/evacuaid/">dapuntaratya.com/tugas/evacuaid</a></td>
  </tr>
</table>

---

## Screenshot

<table>
  <thead>
    <tr>
      <th width="120">State</th>
      <th>Description</th>
      <th width="280">Screenshot</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Empty</b></td>
      <td>Empty environment. The user can create the map manually or load one of the provided sample maps.</td>
      <td><img src="./screenshot/ss_empty.png" alt="Empty EvacuAid map" width="260"></td>
    </tr>
    <tr>
      <td><b>Idle</b></td>
      <td>The obstacle and weighted environment have been created, but the pathfinding algorithm has not been executed yet.</td>
      <td><img src="./screenshot/ss_idle.png" alt="Idle EvacuAid map" width="260"></td>
    </tr>
    <tr>
      <td><b>BFS</b></td>
      <td>BFS has been executed. The visualization shows visited nodes and the final path based on the number of steps.</td>
      <td><img src="./screenshot/ss_bfs.png" alt="BFS result" width="260"></td>
    </tr>
    <tr>
      <td><b>Dijkstra</b></td>
      <td>Dijkstra's algorithm has been executed. The visualization shows the final route based on the lowest total movement cost.</td>
      <td><img src="./screenshot/ss_dijkstra.png" alt="Dijkstra result" width="260"></td>
    </tr>
    <tr>
      <td><b>Compare</b></td>
      <td>The results of BFS and Dijkstra are compared. BFS path is displayed in blue, Dijkstra path is displayed in green, and overlapping cells prioritize Dijkstra's color.</td>
      <td><img src="./screenshot/ss_compare.png" alt="Comparison result" width="260"></td>
    </tr>
  </tbody>
</table>

---

## Background & Objectives

Emergency evacuation is a practical example of a graph problem. A building floor, outdoor area, or corridor system can be represented as a collection of connected points. In EvacuAid, the area is represented as a grid where each cell acts as a vertex and each valid movement between neighboring cells acts as an edge.

The main problem is finding a route from a **start point** to an **exit point** while considering environmental conditions. A route that looks short is not always the best route. For example, a short route may pass through smoke or crowded areas, while a slightly longer route may be safer and more efficient.

This project has several objectives:

<table>
  <thead>
    <tr>
      <th width="220">Objective</th>
      <th>Explanation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Graph modeling</td>
      <td>The grid is modeled as a graph where passable cells become vertices and neighboring movements become edges.</td>
    </tr>
    <tr>
      <td>Algorithm implementation</td>
      <td>BFS and Dijkstra are implemented directly in JavaScript without external libraries.</td>
    </tr>
    <tr>
      <td>Weighted route planning</td>
      <td>Different environments have different movement costs, so Dijkstra can evaluate route quality more realistically.</td>
    </tr>
    <tr>
      <td>Algorithm comparison</td>
      <td>The application compares BFS and Dijkstra using path length, total cost, visited nodes, and execution time.</td>
    </tr>
    <tr>
      <td>Interactive visualization</td>
      <td>The application shows how the algorithms explore the grid and how the final path is formed.</td>
    </tr>
  </tbody>
</table>

---

## Design & Features

EvacuAid is designed as a static web application using **HTML**, **CSS**, and **vanilla JavaScript**. The project does not require a backend server, database, package manager, or external JavaScript library.

### Main Interface Layout

The interface is divided into three main areas:

<table>
  <thead>
    <tr>
      <th width="220">Area</th>
      <th>Purpose</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Left Panel</td>
      <td>Contains grid settings, map editing tools, environment cost information, and sample map actions.</td>
    </tr>
    <tr>
      <td>Center Workspace</td>
      <td>Displays the evacuation grid and the algorithm action buttons.</td>
    </tr>
    <tr>
      <td>Right Panel</td>
      <td>Displays the selected algorithm result, comparison table, and explanatory notes.</td>
    </tr>
  </tbody>
</table>

### Grid Environment

Each cell in the grid represents one area in the evacuation map. The user can manually define the environment by selecting a tool and applying it to the grid.

<table>
  <thead>
    <tr>
      <th width="160">Environment</th>
      <th width="120">Movement Cost</th>
      <th width="120">Passable</th>
      <th>Meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Normal</td>
      <td>1</td>
      <td>Yes</td>
      <td>Standard safe area with the lowest movement cost.</td>
    </tr>
    <tr>
      <td>Smoke</td>
      <td>3</td>
      <td>Yes</td>
      <td>Risky area that can still be passed, but it has a higher movement cost.</td>
    </tr>
    <tr>
      <td>Crowd</td>
      <td>5</td>
      <td>Yes</td>
      <td>Congested area that takes longer to pass.</td>
    </tr>
    <tr>
      <td>Wall</td>
      <td>Blocked</td>
      <td>No</td>
      <td>Solid obstacle that cannot be crossed.</td>
    </tr>
    <tr>
      <td>Fire</td>
      <td>Blocked</td>
      <td>No</td>
      <td>Dangerous area that is treated as completely inaccessible.</td>
    </tr>
  </tbody>
</table>

### Core Features

<table>
  <thead>
    <tr>
      <th width="240">Feature</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Manual grid editing</td>
      <td>The user can create a custom evacuation scenario by placing walls, fire, smoke, crowd areas, start point, and exit point.</td>
    </tr>
    <tr>
      <td>Adjustable grid size</td>
      <td>The number of rows and columns can be changed, with safe minimum and maximum limits.</td>
    </tr>
    <tr>
      <td>Sample maps</td>
      <td>The application includes several predefined maps, such as Smoke Shortcut Trap, Crowd Market Detour, Fire Maze Corridor, and Mixed Disaster Complex.</td>
    </tr>
    <tr>
      <td>BFS execution</td>
      <td>BFS searches the grid by level and finds the path with the smallest number of steps in an unweighted interpretation of the map.</td>
    </tr>
    <tr>
      <td>Dijkstra execution</td>
      <td>Dijkstra searches for the path with the lowest total cost by considering the cost of normal, smoke, and crowd cells.</td>
    </tr>
    <tr>
      <td>Traversal animation</td>
      <td>When BFS or Dijkstra is executed individually, the application animates the visited cells before showing the final path.</td>
    </tr>
    <tr>
      <td>Comparison mode</td>
      <td>The comparison button immediately displays BFS and Dijkstra paths together without animation.</td>
    </tr>
    <tr>
      <td>Performance metrics</td>
      <td>The application displays path found status, path length, total cost, visited nodes, and real execution time.</td>
    </tr>
  </tbody>
</table>

---

## How To Use

The application is operated through direct interaction with the grid and buttons.

<table>
  <thead>
    <tr>
      <th width="80">Step</th>
      <th>Action</th>
      <th>Result</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>The grid size is set using the row and column input fields.</td>
      <td>The map area is resized according to the selected dimensions.</td>
    </tr>
    <tr>
      <td>2</td>
      <td>A map tool is selected from the left panel.</td>
      <td>The selected tool becomes active for grid editing.</td>
    </tr>
    <tr>
      <td>3</td>
      <td>The grid cells are clicked or dragged.</td>
      <td>The selected environment is applied to the cells.</td>
    </tr>
    <tr>
      <td>4</td>
      <td>The start point and exit point are placed on the grid.</td>
      <td>The application has a source and destination for pathfinding.</td>
    </tr>
    <tr>
      <td>5</td>
      <td>BFS or Dijkstra is executed.</td>
      <td>The selected algorithm scans the map, shows visited nodes, and displays the final route.</td>
    </tr>
    <tr>
      <td>6</td>
      <td>The comparison mode is executed.</td>
      <td>BFS and Dijkstra results are shown side by side in the metric table, and their paths are displayed using different colors.</td>
    </tr>
  </tbody>
</table>

### Visual Color Meaning

<table>
  <thead>
    <tr>
      <th width="180">Color / Symbol</th>
      <th>Meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Green cell with S</td>
      <td>Start point.</td>
    </tr>
    <tr>
      <td>Blue cell with E</td>
      <td>Exit point.</td>
    </tr>
    <tr>
      <td>Purple cells</td>
      <td>Visited nodes during single-algorithm visualization.</td>
    </tr>
    <tr>
      <td>Yellow cells</td>
      <td>Final path in single-algorithm visualization.</td>
    </tr>
    <tr>
      <td>Blue path</td>
      <td>BFS path in comparison mode.</td>
    </tr>
    <tr>
      <td>Green path</td>
      <td>Dijkstra path in comparison mode. If BFS and Dijkstra overlap, the green Dijkstra color is prioritized.</td>
    </tr>
  </tbody>
</table>

---

## Code & Implementation

The project is separated into small files so each responsibility is clear. This structure makes the implementation easier to read, test, and explain.

```text
evacuaid/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── grid.js
│   ├── dijkstra.js
│   └── bfs.js
└── README.md
```

### File Responsibility

<table>
  <thead>
    <tr>
      <th width="180">File</th>
      <th>Main Responsibility</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>index.html</code></td>
      <td>Defines the application layout, panels, buttons, result table, comparison table, and script loading order.</td>
    </tr>
    <tr>
      <td><code>css/style.css</code></td>
      <td>Defines the visual design, responsive layout, grid cell colors, path colors, and animation effects.</td>
    </tr>
    <tr>
      <td><code>js/grid.js</code></td>
      <td>Defines the grid model, cell types, movement cost, passability, neighbor generation, start point, exit point, and path cost calculation.</td>
    </tr>
    <tr>
      <td><code>js/bfs.js</code></td>
      <td>Implements BFS, records visited order, reconstructs the path, and returns evaluation metrics.</td>
    </tr>
    <tr>
      <td><code>js/dijkstra.js</code></td>
      <td>Implements Dijkstra's algorithm using a custom binary min-heap priority queue.</td>
    </tr>
    <tr>
      <td><code>js/app.js</code></td>
      <td>Connects the UI with the algorithm modules, handles user interaction, animations, sample maps, and result rendering.</td>
    </tr>
  </tbody>
</table>

### Graph Representation

The grid is treated as a graph:

<table>
  <thead>
    <tr>
      <th width="180">Graph Concept</th>
      <th>Implementation in EvacuAid</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Vertex</td>
      <td>Each passable grid cell is treated as a vertex.</td>
    </tr>
    <tr>
      <td>Edge</td>
      <td>An edge exists between two adjacent passable cells.</td>
    </tr>
    <tr>
      <td>Weight</td>
      <td>The weight is determined by the movement cost of the destination cell.</td>
    </tr>
    <tr>
      <td>Source</td>
      <td>The start point selected by the user.</td>
    </tr>
    <tr>
      <td>Destination</td>
      <td>The exit point selected by the user.</td>
    </tr>
  </tbody>
</table>

The implementation uses four-direction movement:

```text
Up, Down, Left, Right
```

Diagonal movement is not used. This keeps the graph model simple and avoids ambiguous movement rules around wall corners.

### Grid Module

The grid module defines all environment types and their costs.

```javascript
const CELL_TYPES = {
    NORMAL: { id: "normal", cost: 1, passable: true },
    WALL:   { id: "wall",   cost: Infinity, passable: false },
    FIRE:   { id: "fire",   cost: Infinity, passable: false },
    SMOKE:  { id: "smoke",  cost: 3, passable: true },
    CROWD:  { id: "crowd",  cost: 5, passable: true }
};
```

This design separates the map data from the algorithm logic. BFS and Dijkstra do not need to know how the user edits the grid. Both algorithms only depend on the grid API, especially:

<table>
  <thead>
    <tr>
      <th width="220">Function</th>
      <th>Purpose</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>isPassable(row, col)</code></td>
      <td>Checks whether a cell can be visited.</td>
    </tr>
    <tr>
      <td><code>getMovementCost(row, col)</code></td>
      <td>Returns the cost of entering a cell.</td>
    </tr>
    <tr>
      <td><code>getNeighbors(row, col)</code></td>
      <td>Returns all valid neighboring cells.</td>
    </tr>
    <tr>
      <td><code>calculatePathCost(path)</code></td>
      <td>Calculates the total movement cost of a completed path.</td>
    </tr>
  </tbody>
</table>

### BFS Implementation

BFS uses a queue and visits nodes level by level. It is suitable for unweighted shortest path problems because each movement is assumed to have the same cost.

Core logic:

```javascript
queue.push(start);
visited[start.row][start.col] = true;

while (head < queue.length) {
    const current = queue[head];
    head++;

    if (current is exit) {
        found = true;
        break;
    }

    for each neighbor:
        if neighbor has not been visited:
            mark as visited
            store previous node
            push neighbor into queue
}
```

BFS records:

<table>
  <thead>
    <tr>
      <th width="180">Data</th>
      <th>Purpose</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>visited</code></td>
      <td>Prevents repeated processing of the same cell.</td>
    </tr>
    <tr>
      <td><code>previous</code></td>
      <td>Stores parent information for path reconstruction.</td>
    </tr>
    <tr>
      <td><code>visitedOrder</code></td>
      <td>Stores the order of visited cells for animation.</td>
    </tr>
    <tr>
      <td><code>path</code></td>
      <td>Stores the final path from start to exit after reconstruction.</td>
    </tr>
  </tbody>
</table>

Although BFS ignores weights while searching, EvacuAid still calculates the final BFS path cost using the grid cost model. This makes the comparison with Dijkstra meaningful.

### Dijkstra Implementation

Dijkstra's algorithm is used to find the lowest-cost path in a graph with non-negative edge weights. In EvacuAid, normal, smoke, and crowd cells have non-negative costs, while wall and fire cells are excluded from traversal.

The implementation uses a custom binary min-heap as a priority queue. This allows the algorithm to always process the unsettled cell with the smallest known distance.

Core logic:

```javascript
distance[start.row][start.col] = 0;
heap.push(start, priority = 0);

while heap is not empty:
    current = heap.pop();

    if current has already been settled:
        continue;

    mark current as settled;

    if current is exit:
        found = true;
        break;

    for each neighbor:
        newDistance = distance[current] + movementCost(neighbor)

        if newDistance < distance[neighbor]:
            update distance[neighbor]
            store previous node
            push neighbor into heap
```

Dijkstra records:

<table>
  <thead>
    <tr>
      <th width="180">Data</th>
      <th>Purpose</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>distance</code></td>
      <td>Stores the best known cost from start to each cell.</td>
    </tr>
    <tr>
      <td><code>settled</code></td>
      <td>Marks cells whose minimum distance has already been finalized.</td>
    </tr>
    <tr>
      <td><code>previous</code></td>
      <td>Stores parent information for reconstructing the optimal path.</td>
    </tr>
    <tr>
      <td><code>MinHeap</code></td>
      <td>Selects the next cell with the smallest current distance efficiently.</td>
    </tr>
    <tr>
      <td><code>visitedOrder</code></td>
      <td>Stores the algorithm exploration order for visualization.</td>
    </tr>
  </tbody>
</table>

### Path Reconstruction

Both BFS and Dijkstra reconstruct the path using the `previous` matrix. The reconstruction starts from the exit point and moves backward until it reaches the start point.

```javascript
while (current !== null) {
    path.unshift(current);

    if (current is start) {
        return path;
    }

    current = previous[current.row][current.col];
}
```

The result is reversed naturally by using `unshift`, so the final path is ordered from start to exit.

### Animation Implementation

The animation is handled in `app.js`, not inside the algorithm files. This separation is important because the algorithm result and visual effect are different concerns.

The algorithms execute first and produce the real result immediately:

```javascript
result = runBFS(this.grid);
result = runDijkstra(this.grid);
```

After that, the application animates `visitedOrder` and `path` only for visualization. This means the reported execution time stays accurate because it measures the algorithm runtime, not the animation duration.

The single-algorithm visualization has two stages:

<table>
  <thead>
    <tr>
      <th width="180">Stage</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Visited animation</td>
      <td>Cells are colored in the order the algorithm explores them.</td>
    </tr>
    <tr>
      <td>Path animation</td>
      <td>After the exit is found, the final path is connected from start to exit.</td>
    </tr>
  </tbody>
</table>

The comparison mode does not use animation. It directly shows BFS and Dijkstra paths so both results can be compared clearly.

### Sample Map Implementation

Sample maps are generated in `app.js` using helper functions such as:

```javascript
setSampleCell(row, col, type)
setSampleRect(rowStart, rowEnd, colStart, colEnd, type)
```

Each sample map is designed to highlight a different situation:

<table>
  <thead>
    <tr>
      <th width="220">Sample Map</th>
      <th>Purpose</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Smoke Shortcut Trap</td>
      <td>Shows how a direct route can become less optimal when it passes through smoke.</td>
    </tr>
    <tr>
      <td>Crowd Market Detour</td>
      <td>Shows how crowd cost can make a short route more expensive.</td>
    </tr>
    <tr>
      <td>Fire Maze Corridor</td>
      <td>Creates a maze-like situation with blocked fire cells and weighted alternatives.</td>
    </tr>
    <tr>
      <td>Mixed Disaster Complex</td>
      <td>Combines walls, fire, smoke, and crowd areas for a more complex test case.</td>
    </tr>
  </tbody>
</table>

---

## Evaluation

Evaluation is performed by comparing the output of BFS and Dijkstra under different map conditions. The application directly reports the following metrics after each run.

<table>
  <thead>
    <tr>
      <th width="180">Metric</th>
      <th>Meaning</th>
      <th>Why It Matters</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Path Found</td>
      <td>Indicates whether a route from start to exit exists.</td>
      <td>Shows whether the map is still navigable after obstacles are added.</td>
    </tr>
    <tr>
      <td>Path Length</td>
      <td>Number of steps from start to exit.</td>
      <td>Useful for understanding how short or long the route is geometrically.</td>
    </tr>
    <tr>
      <td>Total Cost</td>
      <td>Sum of all movement costs along the path.</td>
      <td>Represents the quality of the route in a weighted emergency environment.</td>
    </tr>
    <tr>
      <td>Visited Nodes</td>
      <td>Number of cells explored by the algorithm.</td>
      <td>Shows how much search effort was needed.</td>
    </tr>
    <tr>
      <td>Execution Time</td>
      <td>Actual runtime of the algorithm in milliseconds.</td>
      <td>Provides a practical performance comparison between algorithms.</td>
    </tr>
  </tbody>
</table>

### Complexity Analysis

Let:

```text
V = number of passable grid cells
E = number of valid movements between cells
```

Since the grid uses four-direction movement, each cell has at most four neighbors. This means the number of edges is proportional to the number of cells in a dense open grid.

<table>
  <thead>
    <tr>
      <th width="180">Algorithm</th>
      <th>Time Complexity</th>
      <th>Space Complexity</th>
      <th>Explanation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>BFS</td>
      <td><code>O(V + E)</code></td>
      <td><code>O(V)</code></td>
      <td>BFS visits each reachable vertex once and scans each valid edge from the adjacency relation.</td>
    </tr>
    <tr>
      <td>Dijkstra</td>
      <td><code>O((V + E) log V)</code></td>
      <td><code>O(V)</code></td>
      <td>Dijkstra uses a binary min-heap priority queue, so heap insertion and extraction require logarithmic time.</td>
    </tr>
  </tbody>
</table>

### BFS Evaluation

BFS gives good results when all cells have equal cost. In that condition, the shortest path by number of steps is also the lowest-cost path. However, EvacuAid contains weighted cells such as smoke and crowd. BFS does not consider these costs while searching.

In a weighted map, BFS may select a path that has fewer steps but higher total cost. This happens because BFS only evaluates the graph by level depth, not by accumulated movement cost.

Example interpretation:

<table>
  <thead>
    <tr>
      <th width="220">Condition</th>
      <th>BFS Behavior</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Open normal grid</td>
      <td>BFS usually gives an efficient and reasonable path.</td>
    </tr>
    <tr>
      <td>Map with walls or fire</td>
      <td>BFS avoids blocked cells and still finds the shortest step count if a path exists.</td>
    </tr>
    <tr>
      <td>Map with smoke or crowd</td>
      <td>BFS may pass through expensive areas because it does not use movement costs during search.</td>
    </tr>
  </tbody>
</table>

### Dijkstra Evaluation

Dijkstra gives better route quality when the map contains different movement costs. The algorithm evaluates the accumulated cost from the start point and always continues from the cell with the lowest known cost.

In EvacuAid, this makes Dijkstra more suitable for emergency route planning. A route through smoke or crowd may be avoided if another route has a lower total cost, even when the alternative route has more steps.

Example interpretation:

<table>
  <thead>
    <tr>
      <th width="220">Condition</th>
      <th>Dijkstra Behavior</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Open normal grid</td>
      <td>Dijkstra may produce a path similar to BFS because all movement costs are equal.</td>
    </tr>
    <tr>
      <td>Map with weighted hazards</td>
      <td>Dijkstra tends to avoid expensive cells when a cheaper alternative exists.</td>
    </tr>
    <tr>
      <td>Complex map with blocked cells</td>
      <td>Dijkstra searches around obstacles while still minimizing total movement cost.</td>
    </tr>
  </tbody>
</table>

### Comparison Result Interpretation

The comparison table is the main evidence for evaluation. The expected difference between BFS and Dijkstra appears most clearly in maps where the direct path contains smoke or crowd cells.

<table>
  <thead>
    <tr>
      <th width="220">Observed Case</th>
      <th>Interpretation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>BFS path length is smaller</td>
      <td>BFS found a geometrically shorter route.</td>
    </tr>
    <tr>
      <td>Dijkstra total cost is smaller</td>
      <td>Dijkstra found a safer or more efficient weighted route.</td>
    </tr>
    <tr>
      <td>BFS and Dijkstra path are the same</td>
      <td>The lowest-step path and the lowest-cost path happen to be identical.</td>
    </tr>
    <tr>
      <td>Dijkstra visits fewer or more nodes</td>
      <td>The number of explored nodes depends on the distribution of cost and obstacles, not only the final path length.</td>
    </tr>
  </tbody>
</table>

### Important Note About Execution Time

The animation does not affect the reported execution time. The algorithm is executed first, then the animation is played afterward using the saved `visitedOrder` and `path`.

This distinction is important for fair evaluation. The measured time represents the algorithm execution only, while the animation exists as a visual explanation of the search process.

---

## Conclusion

EvacuAid demonstrates how graph algorithms can be applied to an emergency evacuation scenario. The grid-based map is a clear representation of a graph, where cells act as vertices and movements between neighboring cells act as edges.

BFS is effective for finding the shortest path in terms of the number of steps. However, BFS does not account for weighted environments. When smoke and crowd areas are introduced, the route with the fewest steps may not be the best route.

Dijkstra's algorithm is more suitable for this project because it considers movement cost. It can choose a slightly longer path when that path produces a lower total cost. This behavior matches the evacuation context better, where safety and accessibility are more important than distance alone.

The final application provides both implementation and evaluation value. It does not only compute a path, but also shows how each algorithm explores the map, compares their results, and explains why algorithm selection depends on the structure of the problem being solved.
