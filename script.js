// ============================================
// DSA VISUALIZER - COMPLETE WORKING VERSION
// All components working with animations - FIXED VERSION
// ============================================

// Global Variables
var currentComponent = null;
var animationSpeed = 5;
var dataSize = 10;
var isAnimating = false;
var animationInterval = null;
var currentData = [];
var animationStep = 0;
var currentAlgorithm = null;
var animationStates = {};

// Component Data with ALL visualization functions - FIXED
var componentData = {
    array: {
        title: "Array Data Structure",
        description: "An array is a collection of elements stored at contiguous memory locations. It allows random access but has fixed size. Insertion and deletion are expensive as elements need to be shifted.",
        detailedInfo: {
            working: "Arrays store elements in contiguous memory locations. Each element can be accessed directly using its index. The memory address of any element can be calculated using: address = base_address + (index × element_size).",
            advantages: "1. Fast random access (O(1))<br>2. Memory efficient (no extra pointers)<br>3. Cache friendly due to contiguous memory",
            disadvantages: "1. Fixed size (cannot resize dynamically)<br>2. Insertion/deletion are O(n)<br>3. Wastage of memory if array is not full",
            realWorld: "Arrays are used in:<br>• Image processing (pixel arrays)<br>• Database indexing<br>• Game development (game boards)<br>• Matrix operations in scientific computing"
        },
        timeComplexity: {
            access: "O(1)",
            search: "O(n)",
            insertion: "O(n)",
            deletion: "O(n)"
        },
        spaceComplexity: "O(n)",
        visualizer: visualizeArray,
        controls: ['access', 'search', 'insert', 'delete'],
        useCases: "Database indexing, Image processing, Game boards, Matrix operations"
    },
    linkedlist: {
        title: "Linked List",
        description: "A linked list is a linear data structure where elements are stored in nodes. Each node contains data and a pointer to the next node. Dynamic size but sequential access only.",
        detailedInfo: {
            working: "Linked lists consist of nodes where each node contains:<br>1. Data field<br>2. Pointer to next node<br>The first node is called HEAD and the last node points to NULL. Memory is allocated dynamically as nodes are added.",
            advantages: "1. Dynamic size (no fixed size limit)<br>2. Efficient insertion/deletion (O(1) at head)<br>3. No memory wastage",
            disadvantages: "1. Sequential access only (O(n) access time)<br>2. Extra memory for pointers<br>3. Not cache friendly",
            realWorld: "Used in:<br>• Music player playlists<br>• Browser history navigation<br>• Undo functionality in editors<br>• Memory allocation systems"
        },
        timeComplexity: {
            access: "O(n)",
            search: "O(n)",
            insertion: "O(1) at head",
            deletion: "O(1) at head"
        },
        spaceComplexity: "O(n)",
        visualizer: visualizeLinkedList,
        controls: ['traverse', 'insert', 'delete', 'reverse'],
        useCases: "Music player playlist, Browser history, Undo functionality, Memory allocation"
    },
    stack: {
        title: "Stack (LIFO)",
        description: "A stack is a linear data structure that follows Last-In-First-Out (LIFO) principle. Operations are performed at one end called TOP.",
        detailedInfo: {
            working: "Stack operations:<br>1. PUSH: Add element to top<br>2. POP: Remove element from top<br>3. PEEK: View top element without removing<br>The stack pointer tracks the top position.",
            advantages: "1. Simple to implement<br>2. Efficient operations (O(1))<br>3. Useful for function calls and recursion",
            disadvantages: "1. Limited access (only top element)<br>2. Fixed size in array implementation<br>3. Can cause stack overflow",
            realWorld: "Applications:<br>• Function call stack in programming<br>• Undo operations in software<br>• Expression evaluation (postfix)<br>• Backtracking algorithms"
        },
        timeComplexity: {
            push: "O(1)",
            pop: "O(1)",
            peek: "O(1)",
            search: "O(n)"
        },
        spaceComplexity: "O(n)",
        visualizer: visualizeStack,
        controls: ['push', 'pop', 'peek', 'isempty'],
        useCases: "Function call stack, Undo operations, Expression evaluation, Backtracking algorithms"
    },
    queue: {
        title: "Queue (FIFO)",
        description: "A queue is a linear data structure that follows First-In-First-Out (FIFO) principle. Elements are added at REAR and removed from FRONT.",
        detailedInfo: {
            working: "Queue operations:<br>1. ENQUEUE: Add element to rear<br>2. DEQUEUE: Remove element from front<br>3. FRONT: Get front element<br>Two pointers track front and rear positions.",
            advantages: "1. Maintains order of processing<br>2. Efficient operations (O(1))<br>3. Useful in scheduling",
            disadvantages: "1. Limited access (only front element)<br>2. Fixed size in array implementation<br>3. Can cause overflow/underflow",
            realWorld: "Used in:<br>• Printer job scheduling<br>• CPU scheduling in OS<br>• Breadth-First Search (BFS)<br>• Call center phone systems"
        },
        timeComplexity: {
            enqueue: "O(1)",
            dequeue: "O(1)",
            peek: "O(1)",
            search: "O(n)"
        },
        spaceComplexity: "O(n)",
        visualizer: visualizeQueue,
        controls: ['enqueue', 'dequeue', 'peek', 'isfull'],
        useCases: "Printer job scheduling, CPU scheduling, Breadth-First Search, Call center systems"
    },
    tree: {
        title: "Binary Search Tree",
        description: "A hierarchical data structure where each node has at most two children (left and right). Left child < Parent < Right child.",
        detailedInfo: {
            working: "BST properties:<br>1. Left subtree contains values less than parent<br>2. Right subtree contains values greater than parent<br>3. No duplicate values<br>Operations: Search, Insert, Delete, Traversal",
            advantages: "1. Fast search O(log n)<br>2. Dynamic size<br>3. Maintains sorted order",
            disadvantages: "1. Can become unbalanced (O(n) worst case)<br>2. Extra memory for pointers<br>3. Complex deletion operation",
            realWorld: "Used in:<br>• File systems<br>• Database indexing<br>• Auto-complete features<br>• Network routing tables"
        },
        timeComplexity: {
            search: "O(log n) avg",
            insertion: "O(log n) avg",
            deletion: "O(log n) avg",
            traversal: "O(n)"
        },
        spaceComplexity: "O(n)",
        visualizer: visualizeTree,
        controls: ['search', 'insert', 'traverse'],
        useCases: "File systems, Database indexing, Auto-complete, Network routing"
    },
    graph: {
        title: "Graph Data Structure",
        description: "A graph consists of vertices (nodes) and edges connecting them. Can be directed or undirected, weighted or unweighted.",
        detailedInfo: {
            working: "Graphs can be represented as:<br>1. Adjacency Matrix: 2D array<br>2. Adjacency List: Array of linked lists<br>Common algorithms: BFS, DFS, Dijkstra's",
            advantages: "1. Can represent complex relationships<br>2. Versatile applications<br>3. Efficient for sparse graphs",
            disadvantages: "1. Complex implementation<br>2. Memory intensive for dense graphs<br>3. Some algorithms are NP-hard",
            realWorld: "Used in:<br>• Social networks<br>• GPS navigation<br>• Network routing<br>• Recommendation systems"
        },
        timeComplexity: {
            bfs: "O(V + E)",
            dfs: "O(V + E)",
            shortestPath: "O(E log V)"
        },
        spaceComplexity: "O(V + E)",
        visualizer: visualizeGraph,
        controls: ['bfs', 'dfs', 'shortestpath'],
        useCases: "Social networks, GPS navigation, Network routing, Recommendation systems"
    },
    hashtable: {
        title: "Hash Table",
        description: "A data structure that maps keys to values using a hash function. Provides average O(1) time complexity for operations.",
        detailedInfo: {
            working: "Hash function converts key to index. Collisions are handled by:<br>1. Separate chaining (linked lists)<br>2. Open addressing (probing)<br>Load factor determines resizing.",
            advantages: "1. Average O(1) operations<br>2. Flexible key types<br>3. Efficient for large datasets",
            disadvantages: "1. Collisions degrade performance<br>2. Memory overhead<br>3. Hash function design critical",
            realWorld: "Used in:<br>• Databases (indexing)<br>• Caching systems<br>• Symbol tables in compilers<br>• Dictionaries"
        },
        timeComplexity: {
            insert: "O(1) avg",
            search: "O(1) avg",
            delete: "O(1) avg"
        },
        spaceComplexity: "O(n)",
        visualizer: visualizeHashTable,
        controls: ['insert', 'search', 'delete'],
        useCases: "Databases, Caching systems, Symbol tables, Dictionaries"
    },
    sorting: {
        title: "Sorting Algorithms",
        description: "Sorting algorithms arrange elements in a specific order (ascending/descending). Different algorithms have different time and space complexities.",
        detailedInfo: {
            bubble: "<strong>Bubble Sort:</strong> Repeatedly compares adjacent elements and swaps if they are in wrong order. Largest elements 'bubble' to the end.",
            selection: "<strong>Selection Sort:</strong> Finds minimum element and swaps it with first unsorted element. Divides array into sorted and unsorted parts.",
            insertion: "<strong>Insertion Sort:</strong> Builds sorted array one element at a time by inserting each element into its correct position.",
            comparison: "<strong>Comparison:</strong><br>• Bubble Sort: O(n²), stable, in-place<br>• Selection Sort: O(n²), unstable, in-place<br>• Insertion Sort: O(n²), stable, in-place"
        },
        timeComplexity: {
            bubble: "O(n²)",
            selection: "O(n²)",
            insertion: "O(n²)"
        },
        spaceComplexity: {
            bubble: "O(1)",
            selection: "O(1)",
            insertion: "O(1)"
        },
        visualizer: visualizeSorting,
        controls: ['bubble', 'selection', 'insertion'],
        useCases: "Database sorting, Search result ranking, Data analysis, E-commerce product listing"
    },
    searching: {
        title: "Searching Algorithms",
        description: "Searching algorithms find elements in data structures. Efficiency depends on whether data is sorted and the algorithm used.",
        detailedInfo: {
            linear: "<strong>Linear Search:</strong> Checks each element sequentially until target is found or end is reached. Works on unsorted data.",
            binary: "<strong>Binary Search:</strong> Divides sorted array in half repeatedly. Compares target with middle element and eliminates half of remaining elements.",
            comparison: "<strong>Comparison:</strong><br>• Linear Search: O(n), works on unsorted<br>• Binary Search: O(log n), requires sorted data"
        },
        timeComplexity: {
            linear: "O(n)",
            binary: "O(log n)"
        },
        spaceComplexity: {
            linear: "O(1)",
            binary: "O(1)"
        },
        visualizer: visualizeSearching,
        controls: ['linear', 'binary'],
        useCases: "Database queries, File search, Phone directory lookup, Game AI decision making"
    },
    dp: {
        title: "Dynamic Programming",
        description: "Solving complex problems by breaking them into simpler subproblems and storing results to avoid redundant computations.",
        detailedInfo: {
            working: "DP approaches:<br>1. Top-down: Memoization (recursive)<br>2. Bottom-up: Tabulation (iterative)<br>Optimal substructure and overlapping subproblems required.",
            advantages: "1. Avoids redundant computations<br>2. Guaranteed optimal solution<br>3. Systematic approach",
            disadvantages: "1. High memory usage<br>2. Difficult to identify subproblems<br>3. Not always intuitive",
            realWorld: "Used in:<br>• Fibonacci sequence<br>• Knapsack problem<br>• Shortest path algorithms<br>• Text justification"
        },
        timeComplexity: {
            fibonacci: "O(n)",
            knapsack: "O(nW)",
            lcs: "O(mn)"
        },
        spaceComplexity: "O(n)",
        visualizer: visualizeDP,
        controls: ['fibonacci', 'knapsack', 'lcs'],
        useCases: "Fibonacci sequence, Knapsack problem, Shortest path, Text justification"
    },
    greedy: {
        title: "Greedy Algorithms",
        description: "Making locally optimal choices at each stage to find global optimum. Works for problems with greedy choice property.",
        detailedInfo: {
            working: "Greedy algorithm steps:<br>1. Make best local choice<br>2. Reduce problem size<br>3. Repeat until solution<br>Doesn't always guarantee global optimum.",
            advantages: "1. Simple and intuitive<br>2. Fast execution<br>3. Low memory usage",
            disadvantages: "1. Not always optimal<br>2. Hard to prove correctness<br>3. Limited applicability",
            realWorld: "Used in:<br>• Minimum spanning tree<br>• Huffman coding<br>• Activity selection<br>• Coin change problem"
        },
        timeComplexity: {
            prim: "O(E log V)",
            huffman: "O(n log n)",
            activity: "O(n log n)"
        },
        spaceComplexity: "O(n)",
        visualizer: visualizeGreedy,
        controls: ['prim', 'huffman', 'activity'],
        useCases: "Minimum spanning tree, Huffman coding, Activity selection, Coin change"
    },
    recursion: {
        title: "Recursion",
        description: "Solving problems by having functions call themselves. Each call solves a smaller instance of the same problem.",
        detailedInfo: {
            working: "Recursive function components:<br>1. Base case: Stop condition<br>2. Recursive case: Call itself with smaller input<br>3. Progress: Move toward base case",
            advantages: "1. Elegant solution for some problems<br>2. Easy to implement for tree/graph traversal<br>3. Natural for divide-and-conquer",
            disadvantages: "1. Stack overflow risk<br>2. Slower than iterative<br>3. Hard to debug",
            realWorld: "Used in:<br>• Tree traversal<br>• Tower of Hanoi<br>• Factorial calculation<br>• Fibonacci sequence"
        },
        timeComplexity: {
            factorial: "O(n)",
            fibonacci: "O(2^n)",
            towers: "O(2^n)"
        },
        spaceComplexity: "O(n)",
        visualizer: visualizeRecursion,
        controls: ['factorial', 'fibonacci', 'towers'],
        useCases: "Tree traversal, Tower of Hanoi, Factorial, Fibonacci"
    },
    bigo: {
        title: "Big-O Complexity Visualizer",
        description: "Visual comparison of different time complexities to understand how algorithms scale with input size.",
        detailedInfo: {
            working: "Big-O notation describes algorithm growth rates:<br>• O(1): Constant time<br>• O(log n): Logarithmic<br>• O(n): Linear<br>• O(n²): Quadratic<br>• O(2ⁿ): Exponential",
            advantages: "1. Understand algorithm efficiency<br>2. Compare different approaches<br>3. Predict performance at scale",
            disadvantages: "1. Asymptotic analysis (ignores constants)<br>2. Worst-case focus<br>3. Theoretical vs practical differences",
            realWorld: "Used in:<br>• Algorithm selection<br>• Performance optimization<br>• System design<br>• Resource planning"
        },
        timeComplexity: {
            constant: "O(1)",
            logarithmic: "O(log n)",
            linear: "O(n)",
            quadratic: "O(n²)",
            exponential: "O(2ⁿ)"
        },
        spaceComplexity: "Varies",
        visualizer: visualizeBigO,
        controls: ['constant', 'logarithmic', 'linear', 'quadratic', 'exponential'],
        useCases: "Algorithm selection, Performance optimization, System design, Resource planning"
    },
    comparison: {
        title: "Algorithm Comparison",
        description: "Compare different algorithms for the same problem to understand trade-offs in time and space complexity.",
        detailedInfo: {
            working: "Algorithm comparison factors:<br>1. Time complexity (Best/Average/Worst)<br>2. Space complexity<br>3. Stability<br>4. In-place operation<br>5. Adaptability",
            advantages: "1. Informed algorithm choice<br>2. Understand trade-offs<br>3. Optimize for specific use case",
            disadvantages: "1. Context dependent<br>2. Implementation matters<br>3. Hardware differences",
            realWorld: "Used in:<br>• Database query optimization<br>• Compiler design<br>• System architecture<br>• Algorithm education"
        },
        timeComplexity: "Varies",
        spaceComplexity: "Varies",
        visualizer: visualizeComparison,
        controls: ['sorting', 'searching', 'graph'],
        useCases: "Database optimization, Compiler design, System architecture, Education"
    }
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('DSA Visualizer Initializing...');
    initializeApp();
});

// Add active class to current page link
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname;
    const headerLinks = document.querySelectorAll('.header-link');
    
    headerLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        
        // Check if current page matches link href
        if (currentPage.includes(linkPath) || 
            (currentPage.endsWith('/') && linkPath === './') ||
            (currentPage.endsWith('index.html') && linkPath === './')) {
            link.classList.add('active');
        }
        
        // Add click animation
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            headerLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
});

function initializeApp() {
    // Initialize all animation states
    initializeAnimationStates();
    
    // Generate initial data
    generateRandomData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize UI
    initializeUI();
    
    // Load default component
    setTimeout(function() {
        loadComponent('array');
    }, 500);
    
    console.log('DSA Visualizer initialized successfully!');
}

function initializeAnimationStates() {
    animationStates = {
        array: { 
            index: 0, 
            operation: 'access', 
            data: [], 
            comparing: [], 
            swapping: [],
            searching: false,
            target: null,
            step: 0,
            inserting: false,
            deleting: false,
            insertIndex: null,
            insertValue: null,
            deleteIndex: null,
            deleteValue: null
        },
        linkedlist: { 
            current: 0, 
            operation: 'traverse', 
            nodes: [], 
            currentIndex: -1,
            inserting: false,
            deleting: false,
            reversing: false,
            step: 0,
            newValue: null,
            reversedNodes: [],
            isReversed: false
        },
        stack: { 
            operation: 'push', 
            step: 0, 
            elements: [], 
            pushing: false, 
            popping: false,
            peeking: false,
            isEmpty: false,
            newValue: null,
            peekValue: null
        },
        queue: { 
            operation: 'enqueue', 
            step: 0, 
            elements: [], 
            enqueuing: false, 
            dequeuing: false,
            peeking: false,
            isFull: false,
            newValue: null,
            peekValue: null,
            maxSize: 8
        },
        tree: {
            operation: 'search',
            step: 0,
            nodes: [],
            current: null,
            visited: [],
            path: [],
            inserting: false,
            newValue: null,
            searchingFor: null,
            found: false,
            root: null,
            level: 0
        },
        graph: {
            operation: 'bfs',
            step: 0,
            nodes: [],
            edges: [],
            visited: [],
            queue: [],
            current: null,
            path: [],
            startNode: 0,
            targetNode: 4,
            parents: {}, // For BFS path reconstruction
            dfsStack: [] // For DFS
        },
        hashtable: {
            operation: 'insert',
            step: 0,
            table: [],
            size: 10,
            collisions: 0,
            keys: [],
            values: [],
            inserting: false,
            searching: false,
            deleting: false,
            newKey: null,
            newValue: null,
            searchKey: null,
            deleteKey: null,
            foundIndex: -1
        },
        sorting: { 
            algorithm: 'bubble', 
            step: 0, 
            i: 0, 
            j: 0, 
            sorted: [], 
            data: [], 
            comparing: [], 
            swapping: [],
            minIndex: 0,
            key: 0,
            keyIndex: 0,
            comparisons: 0,
            swaps: 0,
            n: 0
        },
        searching: { 
            algorithm: 'linear', 
            step: 0, 
            left: 0, 
            right: 0, 
            mid: 0, 
            found: false, 
            checking: [], 
            target: null,
            comparisons: 0,
            currentIndex: 0,
            data: []
        },
        dp: {
            algorithm: 'fibonacci',
            step: 0,
            n: 5,
            memo: [0, 1],
            table: [],
            result: null,
            calculating: false,
            currentStep: 0,
            maxSteps: 10,
            capacity: 50,
            values: [60, 100, 120],
            weights: [10, 20, 30],
            knapsackResult: null,
            lcsResult: null,
            str1: "ABCDGH",
            str2: "AEDFHR",
            lcsTable: []
        },
        greedy: {
            algorithm: 'prim',
            step: 0,
            selected: [],
            remaining: [],
            cost: 0,
            items: [],
            values: [],
            weights: [],
            capacity: 50,
            currentItem: null,
            calculating: false,
            maxSteps: 8
        },
        recursion: {
            algorithm: 'factorial',
            step: 0,
            n: 5,
            result: null,
            callStack: [],
            calculating: false,
            currentCall: null,
            maxSteps: 10,
            finalResult: null,
            computedResults: {}
        },
        bigo: {
            algorithm: 'constant',
            step: 0,
            nValues: [],
            timeValues: [],
            chartData: []
        },
        comparison: {
            category: 'sorting',
            step: 0,
            algorithms: [],
            data: []
        }
    };
}

function initializeUI() {
    // Add explanation panel event listener
    var closeExplanationBtn = document.getElementById('closeExplanation');
    if (closeExplanationBtn) {
        closeExplanationBtn.addEventListener('click', function() {
            var explanationPanel = document.getElementById('explanationPanel');
            if (explanationPanel) {
                explanationPanel.classList.remove('active');
            }
        });
    }
    
    // Open first category by default
    toggleCategory('ds');
}

function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Control buttons
    document.getElementById('playBtn').addEventListener('click', function() {
        if (currentComponent) {
            playAnimation();
        } else {
            showMessage('Please select a DSA component first', 'info');
        }
    });
    
    document.getElementById('pauseBtn').addEventListener('click', pauseAnimation);
    document.getElementById('resetBtn').addEventListener('click', resetAnimation);
    document.getElementById('stepBtn').addEventListener('click', stepAnimation);
    
    // Sliders
    document.getElementById('speedSlider').addEventListener('input', updateSpeed);
    document.getElementById('sizeSlider').addEventListener('input', updateSize);
    
    // Update initial values
    document.getElementById('speedValue').textContent = animationSpeed + 'x';
    document.getElementById('sizeValue').textContent = dataSize;
    
    // Randomize data
    document.getElementById('randomizeBtn').addEventListener('click', function() {
        generateRandomData();
        if (currentComponent && componentData[currentComponent] && componentData[currentComponent].visualizer) {
            componentData[currentComponent].visualizer();
        }
        showMessage('Data randomized! New values generated.', 'info');
    });
    
    // Search
    document.getElementById('searchInput').addEventListener('input', searchComponents);
    
    // Theme toggle
    document.getElementById('themeBtn').addEventListener('click', toggleTheme);
    
    // Modal controls
    document.getElementById('aboutBtn').addEventListener('click', function() { showModal('aboutModal'); });
    document.getElementById('helpBtn').addEventListener('click', function() { showModal('helpModal'); });
    document.getElementById('settingsBtn').addEventListener('click', showEnhancedSettings);
    document.getElementById('quickStartBtn').addEventListener('click', function() { showMessage('Quick Start Guide coming soon!', 'info'); });
    document.getElementById('closeAbout').addEventListener('click', function() { hideModal('aboutModal'); });
    document.getElementById('closeHelp').addEventListener('click', function() { hideModal('helpModal'); });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    console.log('Event listeners setup complete.');
}

// ============================================
// COMPONENT LOADING - FIXED
// ============================================

function loadComponent(component) {
    console.log('Loading component:', component);
    
    if (isAnimating) pauseAnimation();
    
    currentComponent = component;
    animationStep = 0;
    currentAlgorithm = null;
    
    // Check if component exists
    if (!componentData[component]) {
        console.error('Component not found:', component);
        showMessage('Component under development. Please try another component.', 'info');
        return;
    }
    
    var data = componentData[component];
    
    // Reset animation state for this component
    if (animationStates[component]) {
        var state = animationStates[component];
        state.step = 0;
        state.operation = data.controls ? data.controls[0] : null;
        state.algorithm = null;
        
        // Initialize data for the component
        if (state.data && Array.isArray(state.data)) {
            state.data = [...currentData];
        }
        if (state.nodes && Array.isArray(state.nodes)) {
            state.nodes = currentData.slice(0, Math.min(7, currentData.length));
        }
        if (state.elements && Array.isArray(state.elements)) {
            state.elements = currentData.slice(0, Math.min(6, currentData.length));
        }
        if (state.table && Array.isArray(state.table)) {
            state.table = [];
            for (var i = 0; i < state.size; i++) {
                state.table[i] = { key: null, value: null, chain: [] };
            }
        }
        
        // Special reset for DP
        if (component === 'dp') {
            state.result = null;
            state.knapsackResult = null;
            state.lcsResult = null;
            state.memo = [0, 1];
            state.currentStep = 0;
            state.calculating = false;
        }
        
        // Special reset for Recursion
        if (component === 'recursion') {
            state.result = null;
            state.finalResult = null;
            state.calculating = false;
            state.currentCall = null;
            state.callStack = [state.n];
            state.computedResults = {};
        }
        
        // Special reset for Graph
        if (component === 'graph') {
            state.visited = [];
            state.queue = [];
            state.current = null;
            state.path = [];
            state.step = 0;
            state.parents = {};
            state.dfsStack = [];
        }
    }
    
    // Update UI
    document.getElementById('component-title').textContent = data.title;
    document.getElementById('component-description').textContent = data.description;
    
    // Update complexity display
    updateComplexityDisplay(data);
    
    // Update active button in sidebar
    var navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    // Show component
    var canvas = document.getElementById('animationCanvas');
    var algorithmControls = document.getElementById('algorithmControls');
    
    canvas.innerHTML = '';
    algorithmControls.innerHTML = '';
    algorithmControls.classList.remove('active');
    
    // Show controls for the component
    if (data.controls) {
        showComponentControls(data.controls, component);
    }
    
    // Show explanation panel
    showExplanationPanel(data);
    
    // Call visualization function
    if (data.visualizer) {
        try {
            data.visualizer();
        } catch (error) {
            console.error('Error in visualization:', error);
            canvas.innerHTML = `
                <div style="text-align: center; padding: 30px; color: #ffcc00; font-size: 16px; max-width: 100%; overflow: hidden;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 36px; margin-bottom: 15px; display: block;"></i>
                    <h3 style="margin-bottom: 10px; color: #ffcc00;">Visualization Error</h3>
                    <p style="color: #aaa; margin-bottom: 10px; word-wrap: break-word; max-width: 100%;">Error loading visualization. Please try another component.</p>
                </div>
            `;
        }
    }
    
    console.log('Component loaded successfully:', component);
}

// ============================================
// VISUALIZATION FUNCTIONS - FIXED ALL ERRORS
// ============================================

// 1. ARRAY VISUALIZATION - FIXED INSERT/DELETE
function visualizeArray() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var operation = currentAlgorithm || 'access';
    var state = animationStates.array;
    state.operation = operation;
    
    // Initialize data if empty
    if (state.data.length === 0) {
        state.data = [...currentData];
    }
    
    if (operation === 'search' && !state.target) {
        state.target = state.data[Math.floor(Math.random() * state.data.length)];
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Array Visualization - ${operation.charAt(0).toUpperCase() + operation.slice(1)} Operation</h3>
        <div class="array-container" style="
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            padding: 15px;
            gap: clamp(5px, 1vw, 8px);
            min-height: 100px;
            max-height: 150px;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            margin: 0 auto;
            width: 100%;
            overflow-y: auto;
            box-sizing: border-box;
        "></div>
        <div class="array-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="arrayStatus">${getArrayStatusMessage(state)}</span>
        </div>
    `;
    
    var container = canvas.querySelector('.array-container');
    if (!container) return;
    
    // Calculate responsive element size
    var elementCount = state.data.length;
    var containerWidth = container.clientWidth || 800;
    var elementSize = Math.min(60, Math.max(35, (containerWidth - 40) / Math.max(elementCount, 10)));
    
    for (var i = 0; i < state.data.length; i++) {
        var value = state.data[i];
        var element = document.createElement('div');
        element.className = 'array-element';
        element.dataset.index = i;
        element.dataset.value = value;
        
        // Determine element state
        var isComparing = state.comparing.includes(i);
        var isSwapping = state.swapping.includes(i);
        var isCurrent = (state.operation === 'access' && state.index === i) || 
                       (state.operation === 'search' && state.searching && i === state.index) ||
                       (state.operation === 'insert' && state.inserting && i === state.insertIndex) ||
                       (state.operation === 'delete' && state.deleting && i === state.deleteIndex);
        
        // Apply styles
        element.style.background = isSwapping ? 'linear-gradient(135deg, #ff3366, #ff6b6b)' :
                             isComparing ? 'linear-gradient(135deg, #ffcc00, #ff9900)' :
                             isCurrent ? 'linear-gradient(135deg, #00f7ff, #00ccff)' :
                             'linear-gradient(135deg, #667eea, #764ba2)';
        element.style.boxShadow = isSwapping ? '0 0 15px rgba(255, 51, 102, 0.7)' :
                                 isComparing ? '0 0 15px rgba(255, 204, 0, 0.7)' :
                                 isCurrent ? '0 0 15px rgba(0, 247, 255, 0.7)' :
                                 '0 3px 8px rgba(0,0,0,0.3)';
        element.style.transform = isSwapping ? 'scale(1.1)' : isCurrent ? 'scale(1.05)' : 'scale(1)';
        element.style.transition = 'all 0.3s ease';
        element.style.width = elementSize + 'px';
        element.style.height = elementSize + 'px';
        element.style.borderRadius = '8px';
        element.style.display = 'flex';
        element.style.flexDirection = 'column';
        element.style.alignItems = 'center';
        element.style.justifyContent = 'center';
        element.style.color = 'white';
        element.style.fontWeight = 'bold';
        element.style.cursor = 'pointer';
        element.style.flexShrink = '0';
        
        // Value display
        var valueSpan = document.createElement('span');
        valueSpan.className = 'element-value';
        valueSpan.textContent = value;
        valueSpan.style.fontSize = Math.max(12, elementSize * 0.22) + 'px';
        valueSpan.style.lineHeight = '1';
        valueSpan.style.wordWrap = 'break-word';
        valueSpan.style.maxWidth = '100%';
        
        // Index display
        var indexSpan = document.createElement('span');
        indexSpan.className = 'element-index';
        indexSpan.textContent = '[' + i + ']';
        indexSpan.style.fontSize = Math.max(9, elementSize * 0.16) + 'px';
        indexSpan.style.color = '#00f7ff';
        indexSpan.style.marginTop = '4px';
        indexSpan.style.lineHeight = '1';
        indexSpan.style.wordWrap = 'break-word';
        
        element.appendChild(valueSpan);
        element.appendChild(indexSpan);
        
        // Add click event for access operation
        if (operation === 'access') {
            element.addEventListener('click', function() {
                var idx = parseInt(this.dataset.index);
                var val = this.dataset.value;
                var status = document.getElementById('arrayStatus');
                
                if (status) {
                    status.textContent = `Array[${idx}] = ${val} (O(1) access)`;
                    status.style.color = '#00f7ff';
                }
                
                // Visual feedback
                this.style.transform = 'scale(1.15)';
                this.style.boxShadow = '0 0 20px rgba(0, 247, 255, 0.8)';
                
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                    this.style.boxShadow = '0 3px 8px rgba(0,0,0,0.3)';
                }, 500);
            });
        }
        
        container.appendChild(element);
    }
    
    // Add insertion point visualization if inserting
    if (state.operation === 'insert' && state.inserting && state.insertIndex !== null) {
        var insertMarker = document.createElement('div');
        insertMarker.innerHTML = `
            <div style="color: #00ccff; font-weight: bold; text-align: center; position: absolute; top: -25px;">
                <div style="font-size: 18px;">↓</div>
                <div style="font-size: 11px;">Insert</div>
            </div>
        `;
        insertMarker.style.position = 'absolute';
        insertMarker.style.left = '50%';
        insertMarker.style.transform = 'translateX(-50%)';
        container.appendChild(insertMarker);
    }
}

function getArrayStatusMessage(state) {
    switch(state.operation) {
        case 'access':
            return 'Click on elements to access (O(1) time)';
        case 'search':
            return state.searching ? `Searching for: ${state.target}` : `Click Play to search for ${state.target}`;
        case 'insert':
            if (state.inserting) {
                return `Inserting ${state.insertValue} at index ${state.insertIndex}...`;
            }
            return 'Click Play to insert a new element';
        case 'delete':
            if (state.deleting) {
                return `Deleting ${state.deleteValue} at index ${state.deleteIndex}...`;
            }
            return 'Click Play to delete an element';
        default:
            return 'Select an operation and click Play';
    }
}

// 2. LINKED LIST VISUALIZATION - FIXED INSERT/DELETE/REVERSE
function visualizeLinkedList() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var operation = currentAlgorithm || 'traverse';
    var state = animationStates.linkedlist;
    state.operation = operation;
    
    // Initialize nodes if empty
    if (state.nodes.length === 0) {
        var nodeCount = Math.min(8, dataSize);
        state.nodes = currentData.slice(0, nodeCount);
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Linked List Visualization - ${operation.charAt(0).toUpperCase() + operation.slice(1)} Operation</h3>
        <div class="linkedlist-container" style="
            position: relative;
            min-height: 150px;
            max-height: 200px;
            padding: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow-x: auto;
            overflow-y: hidden;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            margin: 0 auto;
            width: 100%;
            box-sizing: border-box;
        "></div>
        <div class="linkedlist-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="linkedlistStatus">${getLinkedListStatusMessage(state)}</span>
        </div>
    `;
    
    var container = canvas.querySelector('.linkedlist-container');
    if (!container) return;
    
    // Calculate responsive node size
    var containerWidth = container.clientWidth || 800;
    var nodeSize = Math.min(50, Math.max(35, containerWidth / 25));
    
    // Head pointer
    var headPointer = document.createElement('div');
    headPointer.className = 'head-pointer';
    headPointer.innerHTML = `
        <div style="color: #00f7ff; font-weight: bold; margin-bottom: 4px; font-size: 11px; white-space: nowrap;">HEAD</div>
        <div style="width: 0; height: 0; border-left: 8px solid #00f7ff; border-top: 5px solid transparent; border-bottom: 5px solid transparent;"></div>
    `;
    headPointer.style.position = 'absolute';
    headPointer.style.left = '15px';
    headPointer.style.top = '50%';
    headPointer.style.transform = 'translateY(-50%)';
    headPointer.style.zIndex = '10';
    container.appendChild(headPointer);
    
    // Create nodes
    var nodesToDisplay = state.reversing ? state.reversedNodes : state.nodes;
    
    for (var i = 0; i < nodesToDisplay.length; i++) {
        var value = nodesToDisplay[i];
        var node = document.createElement('div');
        node.className = 'linkedlist-node';
        node.dataset.index = i;
        node.dataset.value = value;
        
        var isCurrent = (state.currentIndex === i);
        var isInserting = (state.inserting && i === 0);
        var isDeleting = (state.deleting && i === 0);
        
        // Node structure
        var nodeDiv = document.createElement('div');
        nodeDiv.className = 'node-data';
        nodeDiv.style.width = nodeSize + 'px';
        nodeDiv.style.height = nodeSize + 'px';
        nodeDiv.style.background = isDeleting ? 'linear-gradient(135deg, #ff3366, #ff6b6b)' :
                          isInserting ? 'linear-gradient(135deg, #00ccff, #0099cc)' :
                          isCurrent ? 'linear-gradient(135deg, #00f7ff, #00ccff)' :
                          'linear-gradient(135deg, #667eea, #764ba2)';
        nodeDiv.style.borderRadius = '8px';
        nodeDiv.style.display = 'flex';
        nodeDiv.style.alignItems = 'center';
        nodeDiv.style.justifyContent = 'center';
        nodeDiv.style.color = 'white';
        nodeDiv.style.fontWeight = 'bold';
        nodeDiv.style.fontSize = Math.max(12, nodeSize * 0.24) + 'px';
        nodeDiv.style.position = 'relative';
        nodeDiv.style.boxShadow = isDeleting ? '0 0 10px rgba(255, 51, 102, 0.7)' :
                              isInserting ? '0 0 10px rgba(0, 204, 255, 0.7)' :
                              isCurrent ? '0 0 10px rgba(0, 247, 255, 0.7)' :
                              '0 3px 8px rgba(0,0,0,0.3)';
        nodeDiv.style.transition = 'all 0.3s ease';
        nodeDiv.style.transform = isInserting ? 'scale(1.1)' : 'scale(1)';
        nodeDiv.textContent = value;
        nodeDiv.style.wordWrap = 'break-word';
        nodeDiv.style.overflow = 'hidden';
        
        // Next pointer
        if (i < nodesToDisplay.length - 1) {
            var nextDiv = document.createElement('div');
            nextDiv.className = 'node-next';
            nextDiv.style.width = Math.max(20, nodeSize * 0.5) + 'px';
            nextDiv.style.height = '2px';
            nextDiv.style.background = isCurrent ? '#00f7ff' : '#667eea';
            nextDiv.style.position = 'absolute';
            nextDiv.style.right = '-' + Math.max(15, nodeSize * 0.4) + 'px';
            nextDiv.style.top = '50%';
            nextDiv.style.transform = 'translateY(-50%)';
            nextDiv.style.boxShadow = isCurrent ? '0 0 5px rgba(0, 247, 255, 0.5)' : 'none';
            nextDiv.style.transition = 'all 0.3s ease';
            
            var arrowDiv = document.createElement('div');
            arrowDiv.style.width = '0';
            arrowDiv.style.height = '0';
            arrowDiv.style.borderLeft = '6px solid ' + (isCurrent ? '#00f7ff' : '#667eea');
            arrowDiv.style.borderTop = '4px solid transparent';
            arrowDiv.style.borderBottom = '4px solid transparent';
            arrowDiv.style.position = 'absolute';
            arrowDiv.style.right = '0';
            arrowDiv.style.top = '50%';
            arrowDiv.style.transform = 'translateY(-50%)';
            
            nextDiv.appendChild(arrowDiv);
            nodeDiv.appendChild(nextDiv);
        }
        
        node.appendChild(nodeDiv);
        node.style.position = 'relative';
        node.style.display = 'inline-block';
        node.style.margin = '0 ' + Math.max(10, nodeSize * 0.3) + 'px';
        node.style.transition = 'all 0.3s ease';
        
        container.appendChild(node);
    }
    
    // NULL at the end
    if (nodesToDisplay.length > 0) {
        var nullNode = document.createElement('div');
        nullNode.className = 'null-node';
        nullNode.innerHTML = `
            <div style="color: #ff6b6b; font-weight: bold; font-size: clamp(14px, 2vw, 16px); text-shadow: 0 0 5px rgba(255, 107, 107, 0.5);">NULL</div>
        `;
        nullNode.style.display = 'inline-block';
        nullNode.style.margin = '0 15px';
        nullNode.style.verticalAlign = 'middle';
        container.appendChild(nullNode);
    }
}

function getLinkedListStatusMessage(state) {
    switch(state.operation) {
        case 'traverse':
            if (state.currentIndex >= 0 && state.currentIndex < state.nodes.length) {
                return `Traversing: Node ${state.currentIndex}, Value = ${state.nodes[state.currentIndex]}`;
            }
            return 'Click Play to traverse the linked list';
        case 'insert':
            if (state.inserting) {
                return `Inserting new node with value ${state.newValue} at beginning...`;
            }
            return 'Click Play to insert a new node at beginning';
        case 'delete':
            if (state.deleting) {
                return `Deleting node at beginning with value ${state.nodes[0]}...`;
            }
            return 'Click Play to delete first node';
        case 'reverse':
            if (state.reversing) {
                return `Reversing linked list... Step ${state.step}`;
            }
            return 'Click Play to reverse the linked list';
        default:
            return 'Select an operation and click Play';
    }
}

// 3. STACK VISUALIZATION - FIXED ALL OPERATIONS
function visualizeStack() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var operation = currentAlgorithm || 'push';
    var state = animationStates.stack;
    state.operation = operation;
    
    // Initialize stack if empty
    if (state.elements.length === 0) {
        var stackCount = Math.min(6, dataSize);
        state.elements = currentData.slice(0, stackCount);
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Stack Visualization - ${operation.charAt(0).toUpperCase() + operation.slice(1)} Operation (LIFO)</h3>
        <div class="stack-container" style="
            width: clamp(120px, 15vw, 180px);
            height: 260px;
            max-height: 240px;
            margin: 15px auto;
            position: relative;
            border-left: 2px solid #00f7ff;
            border-right: 2px solid #00f7ff;
            border-bottom: 2px solid #00f7ff;
            border-radius: 0 0 10px 10px;
            background: linear-gradient(to bottom, rgba(0, 247, 255, 0.05), rgba(0, 0, 0, 0.2));
            box-shadow: inset 0 0 10px rgba(0,0,0,0.3);
            overflow: hidden;
        ">
            <div class="stack-label" style="
                position: absolute;
                top: -30px;
                left: 50%;
                transform: translateX(-50%);
                color: #00f7ff;
                font-weight: bold;
                font-size: clamp(12px, 1.5vw, 14px);
                text-shadow: 0 0 5px rgba(0, 247, 255, 0.5);
                white-space: nowrap;
                word-wrap: break-word;
            ">TOP →</div>
            <div class="stack-base" style="
                position: absolute;
                bottom: 0;
                width: 100%;
                height: 4px;
                background: linear-gradient(90deg, #00f7ff, #00ccff);
            "></div>
        </div>
        <div class="stack-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="stackStatus">${getStackStatusMessage(state)}</span>
        </div>
    `;
    
    var container = canvas.querySelector('.stack-container');
    if (!container) return;
    
    var stackHeight = 260;
    var elementHeight = Math.min(stackHeight / 8, 45);
    
    // Create stack elements from bottom to top
    for (var i = 0; i < state.elements.length; i++) {
        var value = state.elements[i];
        var element = document.createElement('div');
        element.className = 'stack-element';
        element.dataset.value = value;
        element.dataset.index = i;
        
        var isTop = (i === state.elements.length - 1);
        var isPushing = (state.pushing && isTop && state.newValue === value);
        var isPopping = (state.popping && isTop);
        var isPeeking = (state.peeking && isTop);
        
        element.style.position = 'absolute';
        element.style.bottom = (i * elementHeight) + 'px';
        element.style.width = '100%';
        element.style.height = elementHeight + 'px';
        element.style.background = isPopping ? 'linear-gradient(135deg, #ff3366, #ff6b6b)' :
                                 isPushing ? 'linear-gradient(135deg, #00ccff, #0099cc)' :
                                 isPeeking ? 'linear-gradient(135deg, #ffcc00, #ff9900)' :
                                 isTop ? 'linear-gradient(135deg, #00f7ff, #00ccff)' : 
                                 'linear-gradient(135deg, hsl(' + (240 + i * 15) + ', 70%, 50%), hsl(' + (280 + i * 15) + ', 70%, 50%))';
        element.style.display = 'flex';
        element.style.alignItems = 'center';
        element.style.justifyContent = 'center';
        element.style.color = 'white';
        element.style.fontWeight = 'bold';
        element.style.fontSize = Math.max(12, elementHeight * 0.3) + 'px';
        element.style.transition = 'all 0.5s ease';
        element.style.borderBottom = '1px solid rgba(255,255,255,0.3)';
        element.style.boxShadow = isPopping ? '0 0 10px rgba(255, 51, 102, 0.7)' :
                                 isPushing ? '0 0 10px rgba(0, 204, 255, 0.7)' :
                                 isPeeking ? '0 0 10px rgba(255, 204, 0, 0.7)' :
                                 isTop ? '0 0 10px rgba(0, 247, 255, 0.5)' : 
                                 '0 2px 6px rgba(0,0,0,0.3)';
        element.style.transform = isPushing ? 'scale(1.05)' : 'scale(1)';
        
        // Value display
        var valueSpan = document.createElement('span');
        valueSpan.textContent = value;
        valueSpan.style.textShadow = '0 1px 3px rgba(0,0,0,0.5)';
        valueSpan.style.wordWrap = 'break-word';
        valueSpan.style.maxWidth = '100%';
        
        element.appendChild(valueSpan);
        container.appendChild(element);
    }
    
    // Show empty message if stack is empty
    if (state.elements.length === 0) {
        var emptyMessage = document.createElement('div');
        emptyMessage.style.position = 'absolute';
        emptyMessage.style.top = '50%';
        emptyMessage.style.left = '50%';
        emptyMessage.style.transform = 'translate(-50%, -50%)';
        emptyMessage.style.color = '#ffcc00';
        emptyMessage.style.fontWeight = 'bold';
        emptyMessage.style.fontSize = '14px';
        emptyMessage.style.textAlign = 'center';
        emptyMessage.style.wordWrap = 'break-word';
        emptyMessage.style.maxWidth = '90%';
        emptyMessage.innerHTML = 'Stack is Empty<br><small style="font-size: 11px;">Push some elements</small>';
        container.appendChild(emptyMessage);
    }
}

function getStackStatusMessage(state) {
    switch(state.operation) {
        case 'push':
            if (state.pushing) {
                return `Pushing ${state.newValue} onto stack...`;
            }
            return `Stack: ${state.elements.length} elements | Click Play to push`;
        case 'pop':
            if (state.popping) {
                return `Popping ${state.elements[state.elements.length - 1]} from stack...`;
            }
            return `Stack: ${state.elements.length} elements | Click Play to pop`;
        case 'peek':
            if (state.peeking) {
                return `Peeking top element: ${state.peekValue}`;
            }
            return `Stack: ${state.elements.length} elements | Click Play to peek`;
        case 'isempty':
            return `Stack is ${state.elements.length === 0 ? 'empty' : 'not empty'}`;
        default:
            return `Stack: ${state.elements.length} elements`;
    }
}

// 4. QUEUE VISUALIZATION - FIXED ALL OPERATIONS
function visualizeQueue() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var operation = currentAlgorithm || 'enqueue';
    var state = animationStates.queue;
    state.operation = operation;
    
    // Initialize queue if empty
    if (state.elements.length === 0) {
        var queueCount = Math.min(6, dataSize);
        state.elements = currentData.slice(0, queueCount);
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Queue Visualization - ${operation.charAt(0).toUpperCase() + operation.slice(1)} Operation (FIFO)</h3>
        <div class="queue-container" style="
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 180px;
            max-height: 240px;
            margin: 15px auto;
            position: relative;
            padding: 15px;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 10px;
            max-width: 100%;
            overflow-x: auto;
            overflow-y: hidden;
            width: 100%;
            box-sizing: border-box;
        "></div>
        <div class="queue-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="queueStatus">${getQueueStatusMessage(state)}</span>
        </div>
    `;
    
    var container = canvas.querySelector('.queue-container');
    if (!container) return;
    
    // Calculate responsive element size
    var containerWidth = container.clientWidth || 800;
    var elementSize = Math.min(60, Math.max(35, containerWidth / 15));
    
    // Front and rear labels
    var frontLabel = document.createElement('div');
    frontLabel.className = 'queue-label';
    frontLabel.innerHTML = 'FRONT<br><div style="color: #00f7ff; font-size: 16px; margin-top: 5px;">⬇️</div>';
    frontLabel.style.position = 'absolute';
    frontLabel.style.left = 'clamp(10px, 2vw, 30px)';
    frontLabel.style.top = '50%';
    frontLabel.style.transform = 'translateY(-50%)';
    frontLabel.style.color = '#00f7ff';
    frontLabel.style.fontWeight = 'bold';
    frontLabel.style.textAlign = 'center';
    frontLabel.style.fontSize = 'clamp(10px, 1.5vw, 12px)';
    frontLabel.style.textShadow = '0 0 5px rgba(0, 247, 255, 0.5)';
    frontLabel.style.whiteSpace = 'nowrap';
    frontLabel.style.zIndex = '10';
    container.appendChild(frontLabel);
    
    var rearLabel = document.createElement('div');
    rearLabel.className = 'queue-label';
    rearLabel.innerHTML = 'REAR<br><div style="color: #00ccff; font-size: 16px; margin-top: 5px;">⬇️</div>';
    rearLabel.style.position = 'absolute';
    rearLabel.style.right = 'clamp(10px, 2vw, 30px)';
    rearLabel.style.top = '50%';
    rearLabel.style.transform = 'translateY(-50%)';
    rearLabel.style.color = '#00ccff';
    rearLabel.style.fontWeight = 'bold';
    rearLabel.style.textAlign = 'center';
    rearLabel.style.fontSize = 'clamp(10px, 1.5vw, 12px)';
    rearLabel.style.textShadow = '0 0 5px rgba(0, 204, 255, 0.5)';
    rearLabel.style.whiteSpace = 'nowrap';
    rearLabel.style.zIndex = '10';
    container.appendChild(rearLabel);
    
    // Create queue elements
    for (var i = 0; i < state.elements.length; i++) {
        var value = state.elements[i];
        var element = document.createElement('div');
        element.className = 'queue-element';
        element.dataset.value = value;
        element.dataset.index = i;
        
        var isFront = (i === 0);
        var isRear = (i === state.elements.length - 1);
        var isEnqueuing = (state.enqueuing && isRear);
        var isDequeuing = (state.dequeuing && isFront);
        
        element.style.width = elementSize + 'px';
        element.style.height = elementSize + 'px';
        element.style.background = isDequeuing ? 'linear-gradient(135deg, #ff3366, #ff6b6b)' :
                                 isEnqueuing ? 'linear-gradient(135deg, #00ccff, #0099cc)' :
                                 isFront ? 'linear-gradient(135deg, #00f7ff, #00ccff)' :
                                 isRear ? 'linear-gradient(135deg, #00ccff, #667eea)' :
                                 'linear-gradient(135deg, hsl(' + (200 + i * 15) + ', 70%, 50%), hsl(' + (240 + i * 15) + ', 70%, 50%))';
        element.style.borderRadius = '8px';
        element.style.display = 'flex';
        element.style.alignItems = 'center';
        element.style.justifyContent = 'center';
        element.style.color = 'white';
        element.style.fontWeight = 'bold';
        element.style.margin = '0 clamp(5px, 1vw, 8px)';
        element.style.transition = 'all 0.5s ease';
        element.style.boxShadow = isDequeuing ? '0 0 10px rgba(255, 51, 102, 0.7)' :
                                 isEnqueuing ? '0 0 10px rgba(0, 204, 255, 0.7)' :
                                 isFront ? '0 0 10px rgba(0, 247, 255, 0.7)' :
                                 isRear ? '0 0 10px rgba(0, 204, 255, 0.7)' :
                                 '0 3px 8px rgba(0,0,0,0.3)';
        element.style.fontSize = Math.max(12, elementSize * 0.22) + 'px';
        element.style.transform = isDequeuing ? 'scale(1.1) translateX(-15px)' :
                                 isEnqueuing ? 'scale(1.1) translateX(15px)' : 'scale(1)';
        element.style.textShadow = '0 1px 3px rgba(0,0,0,0.5)';
        element.style.wordWrap = 'break-word';
        element.style.overflow = 'hidden';
        
        element.textContent = value;
        container.appendChild(element);
    }
}

function getQueueStatusMessage(state) {
    switch(state.operation) {
        case 'enqueue':
            if (state.enqueuing) {
                return `Enqueuing ${state.newValue} to rear...`;
            }
            return `Queue: ${state.elements.length} elements | Click Play to enqueue`;
        case 'dequeue':
            if (state.dequeuing) {
                return `Dequeuing ${state.elements[0]} from front...`;
            }
            return `Queue: ${state.elements.length} elements | Click Play to dequeue`;
        case 'peek':
            if (state.peeking) {
                return `Front element: ${state.peekValue}`;
            }
            return `Queue: ${state.elements.length} elements | Click Play to peek`;
        case 'isfull':
            return `Queue is ${state.elements.length >= state.maxSize ? 'full' : 'not full'} (${state.elements.length}/${state.maxSize})`;
        default:
            return `Queue: ${state.elements.length} elements`;
    }
}

// 5. TREE VISUALIZATION - FIXED WITH PROPER ANIMATION AND CONNECTIONS
function visualizeTree() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var operation = currentAlgorithm || 'search';
    var state = animationStates.tree;
    state.operation = operation;
    
    // Create a balanced BST for visualization
    if (state.nodes.length === 0) {
        var sortedData = [...currentData].sort((a, b) => a - b);
        var bstData = [];
        
        function createBalancedBST(arr, start, end) {
            if (start > end) return;
            var mid = Math.floor((start + end) / 2);
            bstData.push(arr[mid]);
            createBalancedBST(arr, start, mid - 1);
            createBalancedBST(arr, mid + 1, end);
        }
        
        createBalancedBST(sortedData, 0, Math.min(7, sortedData.length) - 1);
        state.nodes = bstData.slice(0, 7); // Limit to 7 nodes for better visualization
        
        // Set root
        if (bstData.length > 0) {
            state.root = bstData[0];
        }
    }
    
    if (operation === 'search' && !state.searchingFor) {
        state.searchingFor = state.nodes[Math.floor(Math.random() * state.nodes.length)];
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Binary Search Tree - ${operation.charAt(0).toUpperCase() + operation.slice(1)} Operation</h3>
        <div class="tree-container" style="
            position: relative;
            min-height: 250px;
            max-height: 280px;
            width: 100%;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            padding: 15px;
            margin: 0 auto;
            overflow: auto;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            align-items: center;
        ">
            <div style="text-align: center; margin-bottom: 10px; color: #00f7ff; font-weight: bold; font-size: clamp(12px, 1.5vw, 14px); word-wrap: break-word;">
                Left Child < Parent < Right Child
            </div>
            <div id="tree-visual" style="position: relative; height: 200px; min-width: 100%; display: flex; justify-content: center;"></div>
        </div>
        <div class="tree-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="treeStatus">${getTreeStatusMessage(state)}</span>
        </div>
    `;
    
    var container = document.getElementById('tree-visual');
    if (!container) return;
    
    // Clear container
    container.innerHTML = '';
    
    if (state.nodes.length > 0) {
        // Create a simple tree structure with positions
        var treeStructure = [
            { value: state.nodes[0], x: 50, y: 20, level: 0, isCurrent: state.current === state.nodes[0] },
            { value: state.nodes[1] || 0, x: 25, y: 60, level: 1, isCurrent: state.current === state.nodes[1] },
            { value: state.nodes[2] || 0, x: 75, y: 60, level: 1, isCurrent: state.current === state.nodes[2] },
            { value: state.nodes[3] || 0, x: 12.5, y: 100, level: 2, isCurrent: state.current === state.nodes[3] },
            { value: state.nodes[4] || 0, x: 37.5, y: 100, level: 2, isCurrent: state.current === state.nodes[4] },
            { value: state.nodes[5] || 0, x: 62.5, y: 100, level: 2, isCurrent: state.current === state.nodes[5] },
            { value: state.nodes[6] || 0, x: 87.5, y: 100, level: 2, isCurrent: state.current === state.nodes[6] }
        ];
        
        // Create SVG for connections
        var svgNS = "http://www.w3.org/2000/svg";
        var svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", "100%");
        svg.style.position = "absolute";
        svg.style.top = "0";
        svg.style.left = "0";
        svg.style.zIndex = "1";
        
        // Draw connections between nodes (using percentage positions)
        var connections = [
            { from: 0, to: 1 }, // root to left child
            { from: 0, to: 2 }, // root to right child
            { from: 1, to: 3 }, // left child to left-left
            { from: 1, to: 4 }, // left child to left-right
            { from: 2, to: 5 }, // right child to right-left
            { from: 2, to: 6 }  // right child to right-right
        ];
        
        connections.forEach(conn => {
            if (treeStructure[conn.from] && treeStructure[conn.to] && treeStructure[conn.to].value !== 0) {
                var line = document.createElementNS(svgNS, "line");
                line.setAttribute("x1", treeStructure[conn.from].x + "%");
                line.setAttribute("y1", treeStructure[conn.from].y + "%");
                line.setAttribute("x2", treeStructure[conn.to].x + "%");
                line.setAttribute("y2", treeStructure[conn.to].y + "%");
                line.setAttribute("stroke", state.visited.includes(treeStructure[conn.from].value) ? "#00f7ff" : "#667eea");
                line.setAttribute("stroke-width", "2");
                line.setAttribute("stroke-opacity", "0.7");
                svg.appendChild(line);
            }
        });
        
        container.appendChild(svg);
        
        // Create nodes
        treeStructure.forEach((node, index) => {
            if (node.value === 0) return;
            
            var isCurrent = state.current === node.value;
            var isVisited = state.visited.includes(node.value);
            var isFound = (operation === 'search' && state.found && node.value === state.searchingFor);
            var isPath = state.path.includes(node.value);
            
            var nodeDiv = document.createElement('div');
            nodeDiv.className = 'tree-node';
            
            var nodeSize = Math.min(45, Math.max(35, window.innerWidth / 25));
            var fontSize = Math.max(12, nodeSize * 0.26);
            
            nodeDiv.innerHTML = `
                <div style="
                    width: ${nodeSize}px;
                    height: ${nodeSize}px;
                    background: ${isFound ? 'linear-gradient(135deg, #00f7ff, #00ccff)' :
                               isCurrent ? 'linear-gradient(135deg, #ffcc00, #ff9900)' :
                               isVisited ? 'linear-gradient(135deg, #cc33ff, #9966ff)' :
                               isPath ? 'linear-gradient(135deg, #00ccff, #667eea)' :
                               'linear-gradient(135deg, #667eea, #764ba2)'};
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-weight: bold;
                    font-size: ${fontSize}px;
                    margin: 0 auto;
                    box-shadow: ${isFound ? '0 0 10px rgba(0, 247, 255, 0.7)' :
                                  isCurrent ? '0 0 10px rgba(255, 204, 0, 0.7)' :
                                  isVisited ? '0 0 10px rgba(204, 51, 255, 0.7)' :
                                  isPath ? '0 0 10px rgba(0, 204, 255, 0.7)' :
                                  '0 3px 8px rgba(0,0,0,0.3)'};
                    transition: all 0.3s ease;
                    position: relative;
                    z-index: 2;
                    word-wrap: break-word;
                    overflow: hidden;
                ">${node.value}</div>
                <div style="text-align: center; margin-top: 4px; color: #aaa; font-size: clamp(9px, 1vw, 11px); word-wrap: break-word;">
                    ${index === 0 ? 'Root' : index < 3 ? 'Level 1' : 'Level 2'}
                </div>
            `;
            
            nodeDiv.style.position = 'absolute';
            nodeDiv.style.left = `calc(${node.x}% - ${nodeSize/2}px)`;
            nodeDiv.style.top = `calc(${node.y}% - ${nodeSize/2}px)`;
            nodeDiv.style.textAlign = 'center';
            nodeDiv.style.zIndex = '2';
            
            container.appendChild(nodeDiv);
        });
    }
}

function getTreeStatusMessage(state) {
    switch(state.operation) {
        case 'search':
            if (state.searchingFor) {
                if (state.found) {
                    return `Found ${state.searchingFor} in BST! (O(log n) average)`;
                }
                if (state.current) {
                    return `Searching for ${state.searchingFor}... Current: ${state.current}`;
                }
                return `Click Play to search for ${state.searchingFor}`;
            }
            return 'BST with ' + state.nodes.length + ' nodes | Search operation';
        case 'insert':
            if (state.inserting) {
                return `Inserting ${state.newValue} into BST...`;
            }
            return 'BST with ' + state.nodes.length + ' nodes | Insert operation';
        case 'traverse':
            if (state.visited.length > 0) {
                return `Traversing BST... Visited: ${state.visited.join(', ')}`;
            }
            return 'BST with ' + state.nodes.length + ' nodes | Traverse operation';
        default:
            return 'BST with ' + state.nodes.length + ' nodes';
    }
}

// 6. GRAPH VISUALIZATION - FIXED WITH CENTERED NODES AND RESPONSIVE DESIGN
function visualizeGraph() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var state = animationStates.graph;
    var operation = currentAlgorithm || 'bfs';
    state.operation = operation;
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Graph Visualization - ${operation.toUpperCase()} Algorithm</h3>
        <div class="graph-container" style="
            position: relative;
            min-height: 280px;
            max-height: 320px;
            width: 100%;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            padding: 15px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            overflow: hidden;
            box-sizing: border-box;
        ">
            <div id="graph-visual" style="position: relative; width: 100%; height: 200px; display: flex; justify-content: center; align-items: center;"></div>
            
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(5px, 1vw, 10px); margin: 10px 0; width: 100%;">
                <div style="background: rgba(0, 247, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 120px; flex: 1; max-width: 200px;">
                    <div style="color: #00f7ff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Nodes Visited</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.visited.length}</div>
                </div>
                <div style="background: rgba(0, 204, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 120px; flex: 1; max-width: 200px;">
                    <div style="color: #00ccff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Current Step</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.step}</div>
                </div>
                <div style="background: rgba(255, 204, 0, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 120px; flex: 1; max-width: 200px;">
                    <div style="color: #ffcc00; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">${operation === 'bfs' ? 'Queue Size' : 'Stack Size'}</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${operation === 'bfs' ? state.queue.length : state.dfsStack.length}</div>
                </div>
            </div>
        </div>
        <div class="graph-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="graphStatus">${getGraphStatusMessage(state)}</span>
        </div>
    `;
    
    var container = document.getElementById('graph-visual');
    if (!container) return;
    
    // Initialize graph data if empty
    if (state.nodes.length === 0) {
        state.nodes = Array.from({length: 6}, (_, i) => i);
        state.edges = [
            [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 5]
        ];
        state.startNode = 0;
        state.targetNode = 5;
        state.parents = {};
        state.dfsStack = [];
    }
    
    // Clear container
    container.innerHTML = '';
    
    // Create SVG for graph
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.style.position = "absolute";
    svg.style.top = "0";
    svg.style.left = "0";
    
    // Node positions (circular layout) - centered
    var centerX = "50%";
    var centerY = "50%";
    var radius = "40%";
    var nodePositions = [];
    
    // Calculate container dimensions for positioning
    var containerWidth = container.clientWidth || 500;
    var containerHeight = container.clientHeight || 200;
    var minDimension = Math.min(containerWidth, containerHeight);
    var actualRadius = Math.min(90, minDimension * 0.35);
    
    // Draw edges first
    state.edges.forEach(edge => {
        var from = edge[0], to = edge[1];
        
        // Calculate positions
        var angleFrom = (2 * Math.PI * from) / state.nodes.length;
        var angleTo = (2 * Math.PI * to) / state.nodes.length;
        
        var x1 = 50 + (actualRadius / containerWidth * 100) * Math.cos(angleFrom);
        var y1 = 50 + (actualRadius / containerHeight * 100) * Math.sin(angleFrom);
        var x2 = 50 + (actualRadius / containerWidth * 100) * Math.cos(angleTo);
        var y2 = 50 + (actualRadius / containerHeight * 100) * Math.sin(angleTo);
        
        nodePositions[from] = { x: x1, y: y1 };
        nodePositions[to] = { x: x2, y: y2 };
        
        var line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", x1 + "%");
        line.setAttribute("y1", y1 + "%");
        line.setAttribute("x2", x2 + "%");
        line.setAttribute("y2", y2 + "%");
        
        var isVisitedEdge = (state.visited.includes(from) && state.visited.includes(to));
        var isCurrentEdge = (state.current === from || state.current === to);
        var isPathEdge = false;
        
        // Check if this edge is part of the path to target
        if (state.path.length > 1) {
            for (var i = 0; i < state.path.length - 1; i++) {
                if ((state.path[i] === from && state.path[i+1] === to) || 
                    (state.path[i] === to && state.path[i+1] === from)) {
                    isPathEdge = true;
                    break;
                }
            }
        }
        
        line.setAttribute("stroke", isPathEdge ? "#00f7ff" :
                                     isVisitedEdge ? "#00ccff" : 
                                     isCurrentEdge ? "#ffcc00" : "#667eea");
        line.setAttribute("stroke-width", isPathEdge ? "3" : isVisitedEdge ? "2" : "1.5");
        line.setAttribute("stroke-opacity", isPathEdge ? "0.9" : isVisitedEdge ? "0.8" : "0.5");
        svg.appendChild(line);
    });
    
    container.appendChild(svg);
    
    // Draw nodes
    state.nodes.forEach((node, index) => {
        if (!nodePositions[index]) {
            var angle = (2 * Math.PI * index) / state.nodes.length;
            var x = 50 + (actualRadius / containerWidth * 100) * Math.cos(angle);
            var y = 50 + (actualRadius / containerHeight * 100) * Math.sin(angle);
            nodePositions[index] = { x: x, y: y };
        }
        
        var pos = nodePositions[index];
        var nodeDiv = document.createElement('div');
        nodeDiv.className = 'graph-node';
        
        var isStart = (index === state.startNode);
        var isTarget = (index === state.targetNode);
        var isVisited = state.visited.includes(index);
        var isCurrent = (state.current === index);
        var isInQueue = state.queue.includes(index);
        var isInPath = state.path.includes(index);
        var isInStack = state.dfsStack.includes(index);
        
        var nodeSize = Math.min(40, Math.max(30, window.innerWidth / 30));
        var fontSize = Math.max(12, nodeSize * 0.28);
        
        nodeDiv.innerHTML = `
            <div style="
                width: ${nodeSize}px;
                height: ${nodeSize}px;
                background: ${isInPath ? 'linear-gradient(135deg, #00f7ff, #00ccff)' :
                           isStart ? 'linear-gradient(135deg, #00f7ff, #00ccff)' :
                           isTarget ? 'linear-gradient(135deg, #ff3366, #ff6b6b)' :
                           isCurrent ? 'linear-gradient(135deg, #ffcc00, #ff9900)' :
                           isVisited ? 'linear-gradient(135deg, #cc33ff, #9966ff)' :
                           isInQueue || isInStack ? 'linear-gradient(135deg, #00ccff, #667eea)' :
                           'linear-gradient(135deg, #667eea, #764ba2)'};
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: ${fontSize}px;
                box-shadow: ${isInPath ? '0 0 15px rgba(0, 247, 255, 0.8)' :
                              isStart ? '0 0 10px rgba(0, 247, 255, 0.7)' :
                              isTarget ? '0 0 10px rgba(255, 51, 102, 0.7)' :
                              isCurrent ? '0 0 10px rgba(255, 204, 0, 0.7)' :
                              isVisited ? '0 0 10px rgba(204, 51, 255, 0.7)' :
                              isInQueue || isInStack ? '0 0 10px rgba(0, 204, 255, 0.7)' :
                              '0 3px 8px rgba(0,0,0,0.3)'};
                transition: all 0.3s ease;
                position: relative;
                z-index: 2;
                word-wrap: break-word;
                overflow: hidden;
            ">
                ${node}
            </div>
            <div style="position: absolute; ${
                isStart ? 'top: -25px; font-size: clamp(9px, 1vw, 10px); color: #00f7ff; width: 100%; text-align: center;' : 
                isTarget ? 'bottom: -25px; font-size: clamp(9px, 1vw, 10px); color: #ff3366; width: 100%; text-align: center;' : 
                'display: none;'
            }">
                ${isStart ? 'Start' : isTarget ? 'Target' : ''}
            </div>
        `;
        
        nodeDiv.style.position = 'absolute';
        nodeDiv.style.left = `calc(${pos.x}% - ${nodeSize/2}px)`;
        nodeDiv.style.top = `calc(${pos.y}% - ${nodeSize/2}px)`;
        nodeDiv.style.textAlign = 'center';
        nodeDiv.style.zIndex = '2';
        
        container.appendChild(nodeDiv);
    });
}

function getGraphStatusMessage(state) {
    switch(state.operation) {
        case 'bfs':
            if (state.path.length > 0) {
                return `BFS Algorithm | Found path: ${state.path.join(' → ')} | Length: ${state.path.length-1}`;
            }
            return `BFS Algorithm | Visited: ${state.visited.length} nodes | Queue: ${state.queue.length} nodes`;
        case 'dfs':
            if (state.path.length > 0) {
                return `DFS Algorithm | Found path: ${state.path.join(' → ')} | Length: ${state.path.length-1}`;
            }
            return `DFS Algorithm | Visited: ${state.visited.length} nodes | Stack: ${state.dfsStack.length} nodes`;
        case 'shortestpath':
            if (state.path.length > 0) {
                return `Shortest Path Found: ${state.path.join(' → ')} | Length: ${state.path.length-1}`;
            }
            return `Shortest Path Algorithm | Finding path from ${state.startNode} to ${state.targetNode}`;
        default:
            return `Graph: ${state.operation.toUpperCase()} Algorithm | Step: ${state.step}`;
    }
}

// 7. HASH TABLE VISUALIZATION - FIXED WITH ANIMATIONS
function visualizeHashTable() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var state = animationStates.hashtable;
    var operation = currentAlgorithm || 'insert';
    state.operation = operation;
    
    // Initialize hash table if empty
    if (state.table.length === 0) {
        for (var i = 0; i < state.size; i++) {
            state.table[i] = { key: null, value: null, chain: [] };
        }
        
        // Add some initial data
        var sampleData = currentData.slice(0, 6);
        sampleData.forEach((value, index) => {
            var hashIndex = value % state.size;
            if (state.table[hashIndex].key === null) {
                state.table[hashIndex].key = 'Key' + index;
                state.table[hashIndex].value = value;
            } else {
                state.table[hashIndex].chain.push({ key: 'Key' + index, value: value });
                state.collisions++;
            }
        });
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Hash Table Visualization - ${operation.charAt(0).toUpperCase() + operation.slice(1)} Operation</h3>
        <div class="hashtable-container" style="
            position: relative;
            min-height: 320px;
            max-height: 500px;
            width: 100%;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            padding: 15px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow-y: auto;
            box-sizing: border-box;
        ">
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: clamp(5px, 1vw, 8px); margin: 10px 0; max-width: 500px; width: 100%;" id="hashtable-slots"></div>
            
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(5px, 1vw, 10px); margin: 10px 0; width: 100%;">
                <div style="background: rgba(0, 247, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #00f7ff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Load Factor</div>
                    <div style="font-size: clamp(14px, 2vw, 16px); font-weight: bold; word-wrap: break-word;">${calculateLoadFactor(state).toFixed(2)}</div>
                </div>
                <div style="background: rgba(255, 204, 0, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #ffcc00; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Collisions</div>
                    <div style="font-size: clamp(14px, 2vw, 16px); font-weight: bold; word-wrap: break-word;">${state.collisions}</div>
                </div>
                <div style="background: rgba(0, 204, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #00ccff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Buckets</div>
                    <div style="font-size: clamp(14px, 2vw, 16px); font-weight: bold; word-wrap: break-word;">${state.size}</div>
                </div>
            </div>
        </div>
        <div class="hashtable-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="hashtableStatus">${getHashTableStatusMessage(state)}</span>
        </div>
    `;
    
    var container = document.getElementById('hashtable-slots');
    if (!container) return;
    
    // Create hash table slots
    for (var i = 0; i < state.size; i++) {
        var slot = state.table[i];
        var isCurrent = false;
        var isSearching = (state.searching && state.foundIndex === i);
        var isInserting = (state.inserting && i === (state.newValue % state.size));
        var isDeleting = (state.deleting && i === (state.deleteKey % state.size));
        
        var slotDiv = document.createElement('div');
        slotDiv.className = 'hashtable-slot';
        slotDiv.style.background = isDeleting ? 'linear-gradient(135deg, rgba(255, 51, 102, 0.2), rgba(255, 107, 107, 0.2))' :
                               isSearching ? 'linear-gradient(135deg, rgba(255, 204, 0, 0.2), rgba(255, 153, 0, 0.2))' :
                               isInserting ? 'linear-gradient(135deg, rgba(0, 204, 255, 0.2), rgba(0, 153, 204, 0.2))' :
                               'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))';
        slotDiv.style.border = '2px solid ' + (isDeleting ? '#ff3366' : 
                                             isSearching ? '#ffcc00' : 
                                             isInserting ? '#00ccff' : '#667eea');
        slotDiv.style.borderRadius = '6px';
        slotDiv.style.padding = 'clamp(8px, 1vw, 10px)';
        slotDiv.style.textAlign = 'center';
        slotDiv.style.minHeight = '85px';
        slotDiv.style.display = 'flex';
        slotDiv.style.flexDirection = 'column';
        slotDiv.style.justifyContent = 'center';
        slotDiv.style.transition = 'all 0.3s ease';
        slotDiv.style.transform = isInserting || isSearching || isDeleting ? 'scale(1.03)' : 'scale(1)';
        slotDiv.style.fontSize = 'clamp(11px, 1.5vw, 12px)';
        slotDiv.style.wordWrap = 'break-word';
        slotDiv.style.overflow = 'hidden';
        
        var indexDiv = document.createElement('div');
        indexDiv.style.color = '#00f7ff';
        indexDiv.style.fontSize = 'clamp(10px, 1.5vw, 11px)';
        indexDiv.style.marginBottom = '4px';
        indexDiv.style.fontWeight = 'bold';
        indexDiv.textContent = 'Index ' + i;
        indexDiv.style.wordWrap = 'break-word';
        
        var contentDiv = document.createElement('div');
        contentDiv.style.color = 'white';
        contentDiv.style.fontWeight = 'bold';
        contentDiv.style.fontSize = 'clamp(12px, 1.5vw, 13px)';
        contentDiv.style.wordWrap = 'break-word';
        contentDiv.style.overflow = 'hidden';
        contentDiv.style.textOverflow = 'ellipsis';
        
        if (slot.key !== null) {
            contentDiv.innerHTML = `
                <div style="margin-bottom: 3px; font-size: clamp(11px, 1.5vw, 12px); word-wrap: break-word;">${slot.key}</div>
                <div style="color: #00ccff; font-size: clamp(12px, 1.5vw, 14px); word-wrap: break-word;">→ ${slot.value}</div>
            `;
            
            // Show chain if exists
            if (slot.chain.length > 0) {
                var chainDiv = document.createElement('div');
                chainDiv.style.marginTop = '6px';
                chainDiv.style.paddingTop = '4px';
                chainDiv.style.borderTop = '1px solid rgba(255,255,255,0.1)';
                chainDiv.style.color = '#ffcc00';
                chainDiv.style.fontSize = 'clamp(10px, 1.5vw, 11px)';
                chainDiv.style.maxHeight = '40px';
                chainDiv.style.overflowY = 'auto';
                chainDiv.style.wordWrap = 'break-word';
                
                slot.chain.forEach((item, idx) => {
                    if (idx < 2) { // Show only first 2 chain items
                        var itemDiv = document.createElement('div');
                        itemDiv.style.margin = '2px 0';
                        itemDiv.style.fontSize = 'clamp(9px, 1.5vw, 10px)';
                        itemDiv.textContent = `${item.key} → ${item.value}`;
                        itemDiv.style.wordWrap = 'break-word';
                        chainDiv.appendChild(itemDiv);
                    }
                });
                
                if (slot.chain.length > 2) {
                    var moreDiv = document.createElement('div');
                    moreDiv.style.color = '#aaa';
                    moreDiv.style.fontSize = 'clamp(8px, 1.5vw, 9px)';
                    moreDiv.style.fontStyle = 'italic';
                    moreDiv.textContent = `+${slot.chain.length - 2} more`;
                    moreDiv.style.wordWrap = 'break-word';
                    chainDiv.appendChild(moreDiv);
                }
                
                contentDiv.appendChild(chainDiv);
            }
        } else {
            contentDiv.textContent = 'Empty';
            contentDiv.style.color = '#aaa';
            contentDiv.style.fontStyle = 'italic';
            contentDiv.style.fontSize = 'clamp(11px, 1.5vw, 12px)';
        }
        
        slotDiv.appendChild(indexDiv);
        slotDiv.appendChild(contentDiv);
        container.appendChild(slotDiv);
    }
}

function calculateLoadFactor(state) {
    var occupied = 0;
    for (var i = 0; i < state.size; i++) {
        if (state.table[i].key !== null) {
            occupied++;
        }
    }
    return occupied / state.size;
}

function getHashTableStatusMessage(state) {
    switch(state.operation) {
        case 'insert':
            if (state.inserting) {
                return `Inserting ${state.newKey}: ${state.newValue} at index ${state.newValue % state.size}...`;
            }
            return `Hash Table: ${state.size} buckets | Click Play to insert`;
        case 'search':
            if (state.searching) {
                if (state.foundIndex >= 0) {
                    return `Found ${state.searchKey} at index ${state.foundIndex}!`;
                }
                return `Searching for key: ${state.searchKey}...`;
            }
            return `Hash Table: ${state.size} buckets | Click Play to search`;
        case 'delete':
            if (state.deleting) {
                return `Deleting key: ${state.deleteKey}...`;
            }
            return `Hash Table: ${state.size} buckets | Click Play to delete`;
        default:
            return `Hash Table: ${state.size} buckets | Load: ${calculateLoadFactor(state).toFixed(2)}`;
    }
}

// 8. SORTING VISUALIZATION - FIXED WITH COMPLETE ALGORITHMS
function visualizeSorting() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var algorithm = currentAlgorithm || 'bubble';
    var state = animationStates.sorting;
    state.algorithm = algorithm;
    
    // Initialize data if empty
    if (state.data.length === 0) {
        state.data = [...currentData];
        state.n = state.data.length;
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">${algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Sort Visualization</h3>
        <div class="sorting-container" style="
            display: flex;
            align-items: flex-end;
            justify-content: center;
            min-height: 200px;
            max-height: 260px;
            padding: 15px;
            gap: clamp(2px, 0.5vw, 3px);
            position: relative;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            margin: 0 auto;
            width: 100%;
            box-sizing: border-box;
            overflow-x: auto;
        "></div>
        <div class="sorting-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="sortingStatus">${getSortingStatusMessage(state)}</span>
            <div id="sortingStats" style="font-size: clamp(12px, 1.5vw, 13px); color: #00ccff; margin-top: 5px; word-wrap: break-word;">
                Comparisons: ${state.comparisons} | Swaps: ${state.swaps} | Array Size: ${state.data.length}
            </div>
        </div>
    `;
    
    var container = canvas.querySelector('.sorting-container');
    if (!container) return;
    
    var maxHeight = 160;
    var maxValue = Math.max(...state.data);
    var barCount = state.data.length;
    var barWidth = Math.max(20, Math.min(30, (container.clientWidth - 40) / barCount));
    
    // Clear container
    container.innerHTML = '';
    
    // Create bars
    state.data.forEach(function(value, index) {
        var bar = document.createElement('div');
        bar.className = 'sorting-bar';
        bar.dataset.index = index;
        bar.dataset.value = value;
        
        var height = (value / maxValue) * maxHeight;
        var isSorted = state.sorted.includes(index);
        var isComparing = state.comparing.includes(index);
        var isSwapping = state.swapping.includes(index);
        var isCurrent = (algorithm === 'selection' && index === state.minIndex) || 
                       (algorithm === 'insertion' && index === state.keyIndex) ||
                       (algorithm === 'bubble' && index === state.i);
        
        // Set bar style
        bar.style.width = barWidth + 'px';
        bar.style.height = height + 'px';
        bar.style.background = isSorted ? 'linear-gradient(to top, #00f7ff, #00ccff)' :
                             isSwapping ? 'linear-gradient(to top, #ff3366, #ff6b6b)' :
                             isComparing ? 'linear-gradient(to top, #ffcc00, #ff9900)' :
                             isCurrent ? 'linear-gradient(to top, #cc33ff, #9966ff)' :
                             'linear-gradient(to top, #667eea, #764ba2)';
        bar.style.borderRadius = '4px 4px 0 0';
        bar.style.position = 'relative';
        bar.style.transition = 'all 0.3s ease';
        bar.style.margin = '0 1px';
        bar.style.boxShadow = isSorted ? '0 0 8px rgba(0, 247, 255, 0.5)' :
                               isSwapping ? '0 0 8px rgba(255, 51, 102, 0.5)' :
                               isComparing ? '0 0 8px rgba(255, 204, 0, 0.5)' :
                               isCurrent ? '0 0 8px rgba(204, 51, 255, 0.5)' :
                               '0 1px 4px rgba(0,0,0,0.2)';
        
        // Value label
        var label = document.createElement('div');
        label.className = 'bar-label';
        label.textContent = value;
        label.style.position = 'absolute';
        label.style.bottom = '-20px';
        label.style.width = '100%';
        label.style.textAlign = 'center';
        label.style.color = isSorted ? '#00f7ff' : 
                           isSwapping ? '#ff6b6b' :
                           isComparing ? '#ffcc00' :
                           isCurrent ? '#cc33ff' : '#ffffff';
        label.style.fontWeight = 'bold';
        label.style.fontSize = Math.max(10, barWidth * 0.3) + 'px';
        label.style.textShadow = '0 1px 2px rgba(0,0,0,0.5)';
        label.style.wordWrap = 'break-word';
        
        // Index label
        var indexLabel = document.createElement('div');
        indexLabel.textContent = index;
        indexLabel.style.position = 'absolute';
        indexLabel.style.bottom = '-32px';
        indexLabel.style.width = '100%';
        indexLabel.style.textAlign = 'center';
        indexLabel.style.color = '#aaa';
        indexLabel.style.fontSize = Math.max(9, barWidth * 0.25) + 'px';
        indexLabel.style.wordWrap = 'break-word';
        
        bar.appendChild(label);
        bar.appendChild(indexLabel);
        container.appendChild(bar);
    });
}

function getSortingStatusMessage(state) {
    var algorithm = state.algorithm || 'bubble';
    var algorithmName = algorithm.charAt(0).toUpperCase() + algorithm.slice(1);
    
    if (state.sorted.length === state.data.length) {
        return `${algorithmName} Sort Complete! Array is sorted.`;
    }
    
    switch(algorithm) {
        case 'bubble':
            return `${algorithmName} Sort - Pass ${state.i + 1}/${state.n}`;
        case 'selection':
            return `${algorithmName} Sort - Finding min element in unsorted portion`;
        case 'insertion':
            return `${algorithmName} Sort - Inserting element at correct position`;
        default:
            return `${algorithmName} Sort - Sorting in progress`;
    }
}

// 9. SEARCHING VISUALIZATION - FIXED
function visualizeSearching() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var algorithm = currentAlgorithm || 'linear';
    var state = animationStates.searching;
    state.algorithm = algorithm;
    
    // Initialize data
    if (state.data.length === 0) {
        if (algorithm === 'binary') {
            // For binary search, we need sorted data
            state.data = [...currentData].sort((a, b) => a - b);
            state.left = 0;
            state.right = state.data.length - 1;
        } else {
            state.data = [...currentData];
        }
    }
    
    // Set target if not set
    if (!state.target) {
        var randomIndex = Math.floor(Math.random() * state.data.length);
        state.target = state.data[randomIndex];
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">${algorithm === 'binary' ? 'Binary' : 'Linear'} Search Visualization</h3>
        <div class="searching-container" style="
            display: flex;
            align-items: flex-end;
            justify-content: center;
            min-height: 200px;
            max-height: 260px;
            padding: 15px;
            gap: clamp(2px, 0.5vw, 3px);
            position: relative;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            margin: 0 auto;
            width: 100%;
            box-sizing: border-box;
            overflow-x: auto;
        "></div>
        <div class="searching-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="searchingStatus">${getSearchingStatusMessage(state)}</span>
            <div id="targetValue" style="font-size: clamp(13px, 1.5vw, 14px); font-weight: bold; color: #ffcc00; margin-top: 5px; word-wrap: break-word;">Target: ${state.target}</div>
            <div id="searchingStats" style="font-size: clamp(12px, 1.5vw, 13px); color: #00ccff; margin-top: 5px; word-wrap: break-word;">Array Size: ${state.data.length} | Comparisons: ${state.comparisons}</div>
        </div>
    `;
    
    var container = canvas.querySelector('.searching-container');
    if (!container) return;
    
    var maxHeight = 160;
    var maxValue = Math.max(...state.data);
    var barCount = state.data.length;
    var barWidth = Math.max(20, Math.min(30, (container.clientWidth - 40) / barCount));
    
    // Clear container
    container.innerHTML = '';
    
    // Create bars
    state.data.forEach(function(value, index) {
        var bar = document.createElement('div');
        bar.className = 'searching-bar';
        bar.dataset.index = index;
        bar.dataset.value = value;
        
        var height = (value / maxValue) * maxHeight;
        var isTarget = value === state.target;
        var isChecking = state.checking.includes(index);
        var isRange = (algorithm === 'binary' && index >= state.left && index <= state.right);
        
        // Set bar style
        bar.style.width = barWidth + 'px';
        bar.style.height = height + 'px';
        bar.style.background = isTarget ? 'linear-gradient(to top, #00f7ff, #00ccff)' :
                             isChecking ? 'linear-gradient(to top, #ffcc00, #ff9900)' :
                             (algorithm === 'binary' && isRange) ? 'linear-gradient(to top, #667eea, #764ba2)' :
                             (algorithm === 'binary') ? 'linear-gradient(to top, #333, #666)' :
                             'linear-gradient(to top, #667eea, #764ba2)';
        bar.style.borderRadius = '4px 4px 0 0';
        bar.style.position = 'relative';
        bar.style.transition = 'all 0.3s ease';
        bar.style.margin = '0 1px';
        bar.style.boxShadow = isTarget ? '0 0 8px rgba(0, 247, 255, 0.5)' :
                               isChecking ? '0 0 8px rgba(255, 204, 0, 0.5)' :
                               '0 1px 4px rgba(0,0,0,0.2)';
        bar.style.opacity = (algorithm === 'binary' && !isRange) ? '0.3' : '1';
        
        // Value label
        var label = document.createElement('div');
        label.className = 'bar-label';
        label.textContent = value;
        label.style.position = 'absolute';
        label.style.bottom = '-20px';
        label.style.width = '100%';
        label.style.textAlign = 'center';
        label.style.color = isTarget ? '#00f7ff' : 
                           isChecking ? '#ffcc00' : '#ffffff';
        label.style.fontWeight = 'bold';
        label.style.fontSize = Math.max(10, barWidth * 0.3) + 'px';
        label.style.textShadow = '0 1px 2px rgba(0,0,0,0.5)';
        label.style.wordWrap = 'break-word';
        
        // Index label
        var indexLabel = document.createElement('div');
        indexLabel.textContent = index;
        indexLabel.style.position = 'absolute';
        indexLabel.style.bottom = '-32px';
        indexLabel.style.width = '100%';
        indexLabel.style.textAlign = 'center';
        indexLabel.style.color = '#aaa';
        indexLabel.style.fontSize = Math.max(9, barWidth * 0.25) + 'px';
        indexLabel.style.wordWrap = 'break-word';
        
        bar.appendChild(label);
        bar.appendChild(indexLabel);
        container.appendChild(bar);
    });
}

function getSearchingStatusMessage(state) {
    if (state.found) {
        return `${state.algorithm === 'binary' ? 'Binary' : 'Linear'} Search: Found ${state.target} at index ${state.foundIndex}!`;
    }
    
    switch(state.algorithm) {
        case 'linear':
            if (state.currentIndex < state.data.length) {
                return `Linear Search: Checking index ${state.currentIndex}...`;
            }
            return `Linear Search: ${state.target} not found`;
        case 'binary':
            if (state.left <= state.right) {
                return `Binary Search: Range [${state.left}, ${state.right}], Checking middle...`;
            }
            return `Binary Search: ${state.target} not found`;
        default:
            return `${state.algorithm === 'binary' ? 'Binary' : 'Linear'} Search for ${state.target}`;
    }
}

// 10. DYNAMIC PROGRAMMING VISUALIZATION - FIXED with proper results
function visualizeDP() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var algorithm = currentAlgorithm || 'fibonacci';
    var state = animationStates.dp;
    state.algorithm = algorithm;
    
    // Initialize values for knapsack if empty
    if (algorithm === 'knapsack' && state.values.length === 0) {
        state.values = [60, 100, 120];
        state.weights = [10, 20, 30];
        state.capacity = 50;
        state.knapsackResult = null;
    }
    
    // Initialize strings for LCS if empty
    if (algorithm === 'lcs' && !state.str1) {
        state.str1 = "ABCDGH";
        state.str2 = "AEDFHR";
        state.lcsResult = null;
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Dynamic Programming - ${algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Problem</h3>
        <div class="dp-container" style="
            position: relative;
            min-height: 320px;
            max-height: 360px;
            width: 100%;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            padding: 15px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow-y: auto;
            box-sizing: border-box;
        ">
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)); gap: clamp(5px, 1vw, 8px); margin: 10px 0; max-width: 400px; width: 100%;" id="dp-table"></div>
            
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(5px, 1vw, 10px); margin: 10px 0; width: 100%;">
                <div style="background: rgba(0, 247, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #00f7ff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Current n</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.n}</div>
                </div>
                <div style="background: rgba(255, 204, 0, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #ffcc00; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Step</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.step}</div>
                </div>
                <div style="background: rgba(0, 204, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #00ccff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Result</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${getDPResult(state)}</div>
                </div>
            </div>
            
            <div style="margin-top: 10px; color: #aaa; text-align: center; max-width: 500px; font-size: clamp(12px, 1.5vw, 13px); line-height: 1.5; word-wrap: break-word;">
                ${getDPDescription(state)}
            </div>
        </div>
        <div class="dp-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="dpStatus">${getDPStatusMessage(state)}</span>
        </div>
    `;
    
    var container = document.getElementById('dp-table');
    if (!container) return;
    
    // Calculate Fibonacci numbers up to n
    if (algorithm === 'fibonacci' && state.memo.length <= state.n) {
        for (var i = state.memo.length; i <= state.n; i++) {
            state.memo[i] = state.memo[i-1] + state.memo[i-2];
        }
        state.result = state.memo[state.n];
    }
    
    // Create DP table
    var tableSize = algorithm === 'fibonacci' ? Math.min(10, state.n + 2) : 
                   algorithm === 'knapsack' ? state.values.length + 1 : 
                   Math.min(10, state.str1.length + 1);
    
    for (var i = 0; i < tableSize; i++) {
        var cell = document.createElement('div');
        cell.className = 'dp-cell';
        
        var isCurrent = (i === state.currentStep);
        var isCalculated = (algorithm === 'fibonacci' ? i < state.memo.length : i <= state.currentStep);
        
        cell.style.background = isCurrent ? 'linear-gradient(135deg, rgba(0, 247, 255, 0.2), rgba(0, 204, 255, 0.2))' :
                          isCalculated ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))' :
                          'rgba(255, 255, 255, 0.05)';
        cell.style.border = '2px solid ' + (isCurrent ? '#00f7ff' : 
                                          isCalculated ? '#667eea' : 'rgba(255, 255, 255, 0.1)');
        cell.style.borderRadius = '6px';
        cell.style.padding = 'clamp(10px, 1vw, 12px)';
        cell.style.textAlign = 'center';
        cell.style.minHeight = '65px';
        cell.style.display = 'flex';
        cell.style.flexDirection = 'column';
        cell.style.justifyContent = 'center';
        cell.style.transition = 'all 0.3s ease';
        cell.style.transform = isCurrent ? 'scale(1.03)' : 'scale(1)';
        cell.style.fontSize = 'clamp(12px, 1.5vw, 13px)';
        cell.style.wordWrap = 'break-word';
        
        var labelDiv = document.createElement('div');
        labelDiv.style.color = isCurrent ? '#00f7ff' : 
                              isCalculated ? '#ffffff' : '#888';
        labelDiv.style.fontSize = 'clamp(10px, 1.5vw, 11px)';
        labelDiv.style.marginBottom = '4px';
        labelDiv.style.fontWeight = 'bold';
        
        if (algorithm === 'fibonacci') {
            labelDiv.textContent = `F(${i})`;
        } else if (algorithm === 'knapsack') {
            labelDiv.textContent = i === 0 ? '0' : `Item ${i}`;
        } else {
            labelDiv.textContent = i === 0 ? '' : state.str1[i-1] || '';
        }
        labelDiv.style.wordWrap = 'break-word';
        
        var valueDiv = document.createElement('div');
        valueDiv.style.color = 'white';
        valueDiv.style.fontWeight = 'bold';
        valueDiv.style.fontSize = 'clamp(13px, 1.5vw, 14px)';
        valueDiv.style.wordWrap = 'break-word';
        
        if (algorithm === 'fibonacci') {
            valueDiv.textContent = isCalculated ? state.memo[i] : '?';
        } else if (algorithm === 'knapsack') {
            // Show actual knapsack value if calculated
            if (isCalculated && i > 0) {
                // This is a simplified representation
                valueDiv.textContent = 'Val ' + state.values[i-1];
            } else if (isCalculated) {
                valueDiv.textContent = '0';
            } else {
                valueDiv.textContent = '?';
            }
        } else {
            valueDiv.textContent = isCalculated ? 'DP' : '?';
        }
        
        cell.appendChild(labelDiv);
        cell.appendChild(valueDiv);
        container.appendChild(cell);
    }
}

function getDPResult(state) {
    if (state.algorithm === 'fibonacci') {
        return state.result !== null ? state.result : '?';
    } else if (state.algorithm === 'knapsack') {
        return state.knapsackResult !== null ? state.knapsackResult : '?';
    } else if (state.algorithm === 'lcs') {
        return state.lcsResult !== null ? state.lcsResult : '?';
    }
    return '?';
}

function getDPDescription(state) {
    switch(state.algorithm) {
        case 'fibonacci':
            return "Dynamic programming solves Fibonacci sequence by storing previously calculated values to avoid redundant computations.";
        case 'knapsack':
            return "0/1 Knapsack Problem: Maximize total value without exceeding capacity using dynamic programming.";
        case 'lcs':
            return "Longest Common Subsequence (LCS) finds the longest subsequence present in both sequences.";
        default:
            return "Dynamic programming solves complex problems by breaking them into simpler subproblems and storing results to avoid redundant computations.";
    }
}

function getDPStatusMessage(state) {
    switch(state.algorithm) {
        case 'fibonacci':
            if (state.result !== null) {
                return `Fibonacci(${state.n}) = ${state.result} (computed with DP)`;
            }
            if (state.calculating) {
                return `Calculating Fibonacci(${state.n}) using memoization...`;
            }
            return `Fibonacci Sequence: Computing F(${state.n})`;
        case 'knapsack':
            if (state.knapsackResult !== null) {
                return `Knapsack Result: Maximum value = ${state.knapsackResult} with capacity ${state.capacity}`;
            }
            return `0/1 Knapsack Problem | Capacity: ${state.capacity} | Items: ${state.values.length}`;
        case 'lcs':
            if (state.lcsResult !== null) {
                return `LCS Result: "${state.str1}" and "${state.str2}" = "${state.lcsResult}" (Length: ${state.lcsResult.length})`;
            }
            return `Longest Common Subsequence | Strings: "${state.str1}" and "${state.str2}"`;
        default:
            return `DP: ${state.algorithm} | Step: ${state.step}`;
    }
}

// 11. GREEDY ALGORITHMS VISUALIZATION - FIXED ERRORS
function visualizeGreedy() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var algorithm = currentAlgorithm || 'prim';
    var state = animationStates.greedy;
    state.algorithm = algorithm;
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Greedy Algorithms - ${algorithm.charAt(0).toUpperCase() + algorithm.slice(1)}'s Algorithm</h3>
        <div class="greedy-container" style="
            position: relative;
            min-height: 320px;
            max-height: 600px;
            width: 100%;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            padding: 15px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow-y: auto;
            box-sizing: border-box;
        ">
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: clamp(5px, 1vw, 8px); margin: 10px 0; max-width: 400px; width: 100%;" id="greedy-items"></div>
            
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(5px, 1vw, 10px); margin: 10px 0; width: 100%;">
                <div style="background: rgba(0, 247, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #00f7ff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Selected Items</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.selected.length}</div>
                </div>
                <div style="background: rgba(255, 204, 0, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #ffcc00; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Total ${algorithm === 'knapsack' ? 'Value' : 'Cost'}</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.cost}</div>
                </div>
                <div style="background: rgba(0, 204, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #00ccff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Step</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.step}</div>
                </div>
            </div>
            
            <div style="margin-top: 10px; color: #aaa; text-align: center; max-width: 500px; font-size: clamp(12px, 1.5vw, 13px); line-height: 1.5; word-wrap: break-word;">
                Greedy algorithms make locally optimal choices at each stage with the hope of finding a global optimum. They are simple and efficient but don't always guarantee the optimal solution.
            </div>
        </div>
        <div class="greedy-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="greedyStatus">${getGreedyStatusMessage(state)}</span>
        </div>
    `;
    
    var container = document.getElementById('greedy-items');
    if (!container) return;
    
    // Initialize items if empty
    if (state.items.length === 0) {
        for (var i = 0; i < 8; i++) {
            state.items.push(i);
            state.values.push(Math.floor(Math.random() * 50) + 20);
            state.weights.push(Math.floor(Math.random() * 20) + 5);
        }
    }
    
    // Create items
    for (var i = 0; i < state.items.length; i++) {
        var isSelected = state.selected.includes(i);
        var isCurrent = (state.currentItem === i);
        
        var itemDiv = document.createElement('div');
        itemDiv.className = 'greedy-item';
        
        itemDiv.style.background = isSelected ? 'linear-gradient(135deg, rgba(0, 247, 255, 0.2), rgba(0, 204, 255, 0.2))' :
                          isCurrent ? 'linear-gradient(135deg, rgba(255, 204, 0, 0.2), rgba(255, 153, 0, 0.2))' :
                          'rgba(255, 255, 255, 0.05)';
        itemDiv.style.border = '2px solid ' + (isSelected ? '#00f7ff' : 
                                             isCurrent ? '#ffcc00' : 'rgba(255, 255, 255, 0.1)');
        itemDiv.style.borderRadius = '6px';
        itemDiv.style.padding = 'clamp(10px, 1vw, 12px)';
        itemDiv.style.textAlign = 'center';
        itemDiv.style.minHeight = '80px';
        itemDiv.style.display = 'flex';
        itemDiv.style.flexDirection = 'column';
        itemDiv.style.justifyContent = 'center';
        itemDiv.style.transition = 'all 0.3s ease';
        itemDiv.style.transform = isCurrent ? 'scale(1.03)' : 'scale(1)';
        itemDiv.style.fontSize = 'clamp(11px, 1.5vw, 12px)';
        itemDiv.style.wordWrap = 'break-word';
        
        var itemLabel = document.createElement('div');
        itemLabel.style.color = isSelected ? '#00f7ff' : 
                               isCurrent ? '#ffcc00' : '#888';
        itemLabel.style.fontSize = 'clamp(10px, 1.5vw, 11px)';
        itemLabel.style.marginBottom = '4px';
        itemLabel.style.fontWeight = 'bold';
        itemLabel.textContent = `Item ${i+1}`;
        itemLabel.style.wordWrap = 'break-word';
        
        var itemValue = document.createElement('div');
        itemValue.style.color = 'white';
        itemValue.style.fontWeight = 'bold';
        itemValue.style.fontSize = 'clamp(14px, 2vw, 16px)';
        itemValue.textContent = state.values[i];
        itemValue.style.wordWrap = 'break-word';
        
        var itemWeight = document.createElement('div');
        itemWeight.style.color = '#aaa';
        itemWeight.style.fontSize = 'clamp(9px, 1.5vw, 10px)';
        itemWeight.style.marginTop = '4px';
        itemWeight.textContent = `Weight: ${state.weights[i]}`;
        itemWeight.style.wordWrap = 'break-word';
        
        var itemStatus = document.createElement('div');
        itemStatus.style.color = isSelected ? '#00f7ff' : '#ffcc00';
        itemStatus.style.fontSize = 'clamp(9px, 1.5vw, 10px)';
        itemStatus.style.marginTop = '4px';
        itemStatus.style.fontWeight = 'bold';
        itemStatus.textContent = isSelected ? 'Selected ✓' : 'Available';
        itemStatus.style.wordWrap = 'break-word';
        
        itemDiv.appendChild(itemLabel);
        itemDiv.appendChild(itemValue);
        itemDiv.appendChild(itemWeight);
        itemDiv.appendChild(itemStatus);
        container.appendChild(itemDiv);
    }
}

function getGreedyStatusMessage(state) {
    switch(state.algorithm) {
        case 'prim':
            return `Prim's Algorithm | Selected: ${state.selected.length} nodes | Cost: ${state.cost}`;
        case 'huffman':
            return `Huffman Coding | Building optimal prefix codes`;
        case 'activity':
            return `Activity Selection | Maximum compatible activities`;
        default:
            return `Greedy: ${state.algorithm} | Selected: ${state.selected.length} | Cost: ${state.cost}`;
    }
}

// 12. RECURSION VISUALIZATION - FIXED with proper results
function visualizeRecursion() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var algorithm = currentAlgorithm || 'factorial';
    var state = animationStates.recursion;
    state.algorithm = algorithm;
    
    // Calculate result if not already calculated
    if (state.finalResult === null && !state.calculating) {
        switch(algorithm) {
            case 'factorial':
                if (state.computedResults[state.n]) {
                    state.finalResult = state.computedResults[state.n];
                }
                break;
            case 'fibonacci':
                if (state.computedResults[state.n]) {
                    state.finalResult = state.computedResults[state.n];
                }
                break;
            case 'towers':
                state.finalResult = Math.pow(2, state.n) - 1; // Minimum moves for Tower of Hanoi
                break;
        }
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Recursion - ${algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Calculation</h3>
        <div class="recursion-container" style="
            position: relative;
            min-height: 320px;
            max-height: 360px;
            width: 100%;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            padding: 15px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow-y: auto;
            box-sizing: border-box;
        ">
            <div style="display: flex; flex-direction: column; align-items: center; gap: clamp(8px, 1.5vw, 12px); margin: 10px 0; width: 100%; max-width: 500px;">
                <div style="font-size: clamp(18px, 2.5vw, 22px); color: #00f7ff; font-weight: bold; margin-bottom: 5px; text-align: center; word-wrap: break-word;">
                    ${algorithm}(${state.n}) = ${state.finalResult !== null ? state.finalResult : 'Calculating...'}
                </div>
                
                <div style="display: flex; gap: clamp(5px, 1vw, 8px); flex-wrap: wrap; justify-content: center; min-height: 80px; width: 100%;" id="call-stack"></div>
                
                <div style="font-size: clamp(14px, 1.5vw, 16px); color: #aaa; margin-top: 10px; text-align: center; padding: 12px; background: rgba(255,255,255,0.05); border-radius: 8px; width: 100%; word-wrap: break-word;">
                    ${getRecursionFormula(state)}
                </div>
            </div>
            
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(5px, 1vw, 10px); margin: 10px 0; width: 100%;">
                <div style="background: rgba(0, 247, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #00f7ff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Current n</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.currentCall !== null ? state.currentCall : state.n}</div>
                </div>
                <div style="background: rgba(255, 204, 0, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #ffcc00; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Call Stack</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.callStack.length}</div>
                </div>
                <div style="background: rgba(0, 204, 255, 0.1); padding: clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px); border-radius: 8px; text-align: center; min-width: 100px; flex: 1; max-width: 150px;">
                    <div style="color: #00ccff; font-weight: bold; margin-bottom: 3px; font-size: clamp(10px, 1.5vw, 12px); word-wrap: break-word;">Result</div>
                    <div style="font-size: clamp(16px, 2.5vw, 20px); font-weight: bold; word-wrap: break-word;">${state.finalResult !== null ? state.finalResult : 'Calculating...'}</div>
                </div>
            </div>
        </div>
        <div class="recursion-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="recursionStatus">${getRecursionStatusMessage(state)}</span>
        </div>
    `;
    
    var container = document.getElementById('call-stack');
    if (!container) return;
    
    // Initialize call stack if empty
    if (state.callStack.length === 0 && !state.calculating) {
        state.callStack = [state.n];
        state.computedResults = {};
    }
    
    // Display call stack
    state.callStack.forEach((call, index) => {
        var isCurrent = (index === state.callStack.length - 1);
        var isBaseCase = (call === 0 || call === 1 || call === 'base');
        
        var callDiv = document.createElement('div');
        callDiv.style.background = isCurrent ? 'linear-gradient(135deg, rgba(0, 247, 255, 0.2), rgba(0, 204, 255, 0.2))' :
                                 isBaseCase ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))' :
                                 'rgba(255, 255, 255, 0.05)';
        callDiv.style.border = '2px solid ' + (isCurrent ? '#00f7ff' : 
                                             isBaseCase ? '#667eea' : 'rgba(255, 255, 255, 0.1)');
        callDiv.style.borderRadius = '6px';
        callDiv.style.padding = 'clamp(6px, 1vw, 8px) clamp(8px, 1.5vw, 12px)';
        callDiv.style.textAlign = 'center';
        callDiv.style.minWidth = '65px';
        callDiv.style.transition = 'all 0.3s ease';
        callDiv.style.transform = isCurrent ? 'scale(1.05)' : 'scale(1)';
        callDiv.style.boxShadow = isCurrent ? '0 0 10px rgba(0, 247, 255, 0.5)' : '0 3px 8px rgba(0,0,0,0.3)';
        callDiv.style.fontSize = 'clamp(12px, 1.5vw, 13px)';
        callDiv.style.wordWrap = 'break-word';
        
        var callLabel = document.createElement('div');
        callLabel.style.color = isCurrent ? '#00f7ff' : 
                               isBaseCase ? '#ffffff' : '#888';
        callLabel.style.fontWeight = 'bold';
        callLabel.style.fontSize = 'clamp(13px, 1.5vw, 14px)';
        callLabel.textContent = `${state.algorithm}(${call})`;
        callLabel.style.wordWrap = 'break-word';
        
        var callStatus = document.createElement('div');
        callStatus.style.color = isBaseCase ? '#00f7ff' : '#ffcc00';
        callStatus.style.fontSize = 'clamp(10px, 1.5vw, 11px)';
        callStatus.style.marginTop = '4px';
        callStatus.style.fontWeight = 'bold';
        callStatus.textContent = isBaseCase ? 'Base case' : 'Recursive call';
        callStatus.style.wordWrap = 'break-word';
        
        callDiv.appendChild(callLabel);
        callDiv.appendChild(callStatus);
        container.appendChild(callDiv);
    });
}

function getRecursionFormula(state) {
    switch(state.algorithm) {
        case 'factorial':
            if (state.n === 0 || state.n === 1) return 'Factorial(0) = 1, Factorial(1) = 1';
            return `Factorial(${state.n}) = ${state.n} × Factorial(${state.n-1})`;
        case 'fibonacci':
            if (state.n === 0) return 'Fibonacci(0) = 0';
            if (state.n === 1) return 'Fibonacci(1) = 1';
            return `Fibonacci(${state.n}) = Fibonacci(${state.n-1}) + Fibonacci(${state.n-2})`;
        case 'towers':
            return `Tower of Hanoi with ${state.n} disks: Minimum moves = 2^${state.n} - 1 = ${Math.pow(2, state.n) - 1}`;
        default:
            return `Recursive calculation of ${state.algorithm}`;
    }
}

function getRecursionStatusMessage(state) {
    if (state.finalResult !== null) {
        return `${state.algorithm.charAt(0).toUpperCase() + state.algorithm.slice(1)}(${state.n}) = ${state.finalResult} (computed recursively)`;
    }
    if (state.result !== null) {
        return `${state.algorithm.charAt(0).toUpperCase() + state.algorithm.slice(1)}(${state.n}) = ${state.result} (computed recursively)`;
    }
    if (state.calculating) {
        return `Calculating ${state.algorithm}(${state.currentCall !== null ? state.currentCall : state.n}) recursively...`;
    }
    return `Recursion: ${state.algorithm}(${state.n}) | Stack: ${state.callStack.length} calls`;
}

// 13. BIG-O VISUALIZATION - FIXED
function visualizeBigO() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var algorithm = currentAlgorithm || 'constant';
    var state = animationStates.bigo;
    state.algorithm = algorithm;
    
    // Generate data points for visualization
    if (state.nValues.length === 0) {
        state.nValues = Array.from({length: 10}, (_, i) => i + 1);
        state.timeValues = state.nValues.map(n => {
            switch(algorithm) {
                case 'constant': return 1;
                case 'logarithmic': return Math.log2(n);
                case 'linear': return n;
                case 'quadratic': return n * n;
                case 'exponential': return Math.pow(2, n);
                default: return n;
            }
        });
    }
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Big-O Complexity - ${algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Time</h3>
        <div class="bigo-container" style="
            position: relative;
            min-height: 320px;
            max-height: 360px;
            width: 100%;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            padding: 15px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            box-sizing: border-box;
        ">
            <div style="width: 100%; max-width: 500px; margin: 10px 0;">
                <!-- Complexity Chart -->
                <div style="position: relative; height: 160px; border-left: 2px solid #00f7ff; border-bottom: 2px solid #00f7ff; padding-left: 30px; padding-bottom: 25px; overflow-x: auto;">
                    ${state.nValues.map((n, index) => {
                        const value = state.timeValues[index];
                        const maxValue = Math.max(...state.timeValues);
                        const height = (value / maxValue) * 120;
                        const left = (index / (state.nValues.length - 1)) * 100;
                        const colors = {
                            constant: '#00f7ff',
                            logarithmic: '#00ccff',
                            linear: '#ffcc00',
                            quadratic: '#ff3366',
                            exponential: '#cc33ff'
                        };
                        return `
                            <div style="
                                position: absolute;
                                left: ${left}%;
                                bottom: 0;
                                width: clamp(20px, 3vw, 25px);
                                height: ${height}px;
                                background: linear-gradient(to top, ${colors[algorithm] || '#00f7ff'}, ${colors[algorithm] || '#00ccff'}80);
                                border-radius: 3px 3px 0 0;
                                transition: all 0.3s ease;
                            ">
                                <div style="position: absolute; top: -22px; left: 0; right: 0; text-align: center; color: white; font-size: clamp(10px, 1.5vw, 11px); font-weight: bold; word-wrap: break-word;">${value.toFixed(1)}</div>
                            </div>
                        `;
                    }).join('')}
                    
                    <!-- X-axis labels -->
                    <div style="position: absolute; bottom: -25px; left: 0; right: 0; display: flex; justify-content: space-between; padding: 0 30px; font-size: clamp(10px, 1.5vw, 11px);">
                        ${state.nValues.map(n => `<div style="color: #aaa; word-wrap: break-word;">n=${n}</div>`).join('')}
                    </div>
                    
                    <!-- Y-axis label -->
                    <div style="position: absolute; left: -25px; top: 50%; transform: translateY(-50%) rotate(-90deg); color: #aaa; font-size: clamp(11px, 1.5vw, 12px); white-space: nowrap; word-wrap: break-word;">Time Complexity</div>
                </div>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(90px, 1fr)); gap: clamp(5px, 1vw, 8px); margin: 10px 0; max-width: 500px; width: 100%;">
                <div style="background: ${algorithm === 'constant' ? 'rgba(0, 247, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)'}; border: 2px solid ${algorithm === 'constant' ? '#00f7ff' : '#667eea'}; border-radius: 6px; padding: clamp(6px, 1vw, 8px); text-align: center; cursor: pointer; font-size: clamp(11px, 1.5vw, 12px);" onclick="loadBigOAlgorithm('constant')">
                    <div style="color: ${algorithm === 'constant' ? '#00f7ff' : '#888'}; font-weight: bold; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">O(1)</div>
                    <div style="color: white; font-size: clamp(10px, 1.5vw, 11px); word-wrap: break-word;">Constant</div>
                </div>
                <div style="background: ${algorithm === 'logarithmic' ? 'rgba(0, 204, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)'}; border: 2px solid ${algorithm === 'logarithmic' ? '#00ccff' : '#667eea'}; border-radius: 6px; padding: clamp(6px, 1vw, 8px); text-align: center; cursor: pointer; font-size: clamp(11px, 1.5vw, 12px);" onclick="loadBigOAlgorithm('logarithmic')">
                    <div style="color: ${algorithm === 'logarithmic' ? '#00ccff' : '#888'}; font-weight: bold; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">O(log n)</div>
                    <div style="color: white; font-size: clamp(10px, 1.5vw, 11px); word-wrap: break-word;">Logarithmic</div>
                </div>
                <div style="background: ${algorithm === 'linear' ? 'rgba(255, 204, 0, 0.2)' : 'rgba(255, 255, 255, 0.05)'}; border: 2px solid ${algorithm === 'linear' ? '#ffcc00' : '#667eea'}; border-radius: 6px; padding: clamp(6px, 1vw, 8px); text-align: center; cursor: pointer; font-size: clamp(11px, 1.5vw, 12px);" onclick="loadBigOAlgorithm('linear')">
                    <div style="color: ${algorithm === 'linear' ? '#ffcc00' : '#888'}; font-weight: bold; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">O(n)</div>
                    <div style="color: white; font-size: clamp(10px, 1.5vw, 11px); word-wrap: break-word;">Linear</div>
                </div>
                <div style="background: ${algorithm === 'quadratic' ? 'rgba(255, 51, 102, 0.2)' : 'rgba(255, 255, 255, 0.05)'}; border: 2px solid ${algorithm === 'quadratic' ? '#ff3366' : '#667eea'}; border-radius: 6px; padding: clamp(6px, 1vw, 8px); text-align: center; cursor: pointer; font-size: clamp(11px, 1.5vw, 12px);" onclick="loadBigOAlgorithm('quadratic')">
                    <div style="color: ${algorithm === 'quadratic' ? '#ff3366' : '#888'}; font-weight: bold; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">O(n²)</div>
                    <div style="color: white; font-size: clamp(10px, 1.5vw, 11px); word-wrap: break-word;">Quadratic</div>
                </div>
                <div style="background: ${algorithm === 'exponential' ? 'rgba(204, 51, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)'}; border: 2px solid ${algorithm === 'exponential' ? '#cc33ff' : '#667eea'}; border-radius: 6px; padding: clamp(6px, 1vw, 8px); text-align: center; cursor: pointer; font-size: clamp(11px, 1.5vw, 12px);" onclick="loadBigOAlgorithm('exponential')">
                    <div style="color: ${algorithm === 'exponential' ? '#cc33ff' : '#888'}; font-weight: bold; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">O(2ⁿ)</div>
                    <div style="color: white; font-size: clamp(10px, 1.5vw, 11px); word-wrap: break-word;">Exponential</div>
                </div>
            </div>
            
            <div style="margin-top: 10px; color: #aaa; text-align: center; max-width: 500px; font-size: clamp(12px, 1.5vw, 13px); line-height: 1.5; word-wrap: break-word;">
                Big-O notation describes how the runtime or space requirements of an algorithm grow as the input size increases. This helps in comparing algorithm efficiency.
            </div>
        </div>
        <div class="bigo-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="bigoStatus">Big-O: ${algorithm} | Growth Rate: ${getGrowthRateDescription(algorithm)}</span>
        </div>
    `;
}

// 14. COMPARISON VISUALIZATION - FIXED
function visualizeComparison() {
    var canvas = document.getElementById('animationCanvas');
    if (!canvas) return;
    
    var category = currentAlgorithm || 'sorting';
    var state = animationStates.comparison;
    state.category = category;
    
    canvas.innerHTML = `
        <h3 style="margin-bottom: 15px; color: #00f7ff; text-align: center; font-size: clamp(1.2rem, 3vw, 1.8rem); text-shadow: 0 0 10px rgba(0, 247, 255, 0.5); word-wrap: break-word; max-width: 100%;">Algorithm Comparison - ${category.charAt(0).toUpperCase() + category.slice(1)} Algorithms</h3>
        <div class="comparison-container" style="
            position: relative;
            min-height: 320px;
            max-height: 360px;
            width: 100%;
            background: rgba(0, 0, 0, 0.1);
            border-radius: 12px;
            padding: 15px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow-y: auto;
            box-sizing: border-box;
        ">
            <div style="width: 100%; max-width: 600px; margin: 10px 0;">
                <!-- Comparison Table -->
                <div style="overflow-x: auto; font-size: clamp(12px, 1.5vw, 13px);">
                    <table style="width: 100%; border-collapse: collapse; color: white; font-size: clamp(12px, 1.5vw, 13px); min-width: 500px;">
                        <thead>
                            <tr style="background: rgba(0, 247, 255, 0.1);">
                                <th style="padding: clamp(8px, 1vw, 10px); text-align: left; border-bottom: 2px solid #00f7ff; font-size: clamp(13px, 1.5vw, 14px); word-wrap: break-word;">Algorithm</th>
                                <th style="padding: clamp(8px, 1vw, 10px); text-align: left; border-bottom: 2px solid #00f7ff; font-size: clamp(13px, 1.5vw, 14px); word-wrap: break-word;">Time Complexity</th>
                                <th style="padding: clamp(8px, 1vw, 10px); text-align: left; border-bottom: 2px solid #00f7ff; font-size: clamp(13px, 1.5vw, 14px); word-wrap: break-word;">Space Complexity</th>
                                <th style="padding: clamp(8px, 1vw, 10px); text-align: left; border-bottom: 2px solid #00f7ff; font-size: clamp(13px, 1.5vw, 14px); word-wrap: break-word;">Stable</th>
                                <th style="padding: clamp(8px, 1vw, 10px); text-align: left; border-bottom: 2px solid #00f7ff; font-size: clamp(13px, 1.5vw, 14px); word-wrap: break-word;">In-place</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${getComparisonData(category).map(algo => `
                                <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); transition: all 0.3s ease; cursor: pointer;" onclick="showAlgorithmDetails('${algo.name}')">
                                    <td style="padding: clamp(8px, 1vw, 10px); font-weight: bold; color: #00f7ff; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">${algo.name}</td>
                                    <td style="padding: clamp(8px, 1vw, 10px);">
                                        <div style="color: ${getComplexityColor(algo.time)}; font-family: monospace; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">${algo.time}</div>
                                    </td>
                                    <td style="padding: clamp(8px, 1vw, 10px);">
                                        <div style="color: ${getComplexityColor(algo.space)}; font-family: monospace; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">${algo.space}</div>
                                    </td>
                                    <td style="padding: clamp(8px, 1vw, 10px);">
                                        <div style="color: ${algo.stable ? '#00f7ff' : '#ff3366'}; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">
                                            ${algo.stable ? '✓ Yes' : '✗ No'}
                                        </div>
                                    </td>
                                    <td style="padding: clamp(8px, 1vw, 10px);">
                                        <div style="color: ${algo.inPlace ? '#00f7ff' : '#ff3366'}; font-size: clamp(12px, 1.5vw, 13px); word-wrap: break-word;">
                                            ${algo.inPlace ? '✓ Yes' : '✗ No'}
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(5px, 1vw, 10px); margin: 10px 0;">
                <button onclick="loadComparisonCategory('sorting')" style="
                    padding: clamp(6px, 1vw, 8px) clamp(12px, 1.5vw, 16px);
                    background: ${category === 'sorting' ? 'linear-gradient(45deg, #00f7ff, #00ccff)' : 'rgba(255, 255, 255, 0.05)'};
                    border: 2px solid ${category === 'sorting' ? '#00f7ff' : 'rgba(255, 255, 255, 0.1)'};
                    border-radius: 6px;
                    color: ${category === 'sorting' ? '#0a0a0f' : 'white'};
                    cursor: pointer;
                    font-weight: bold;
                    transition: all 0.3s ease;
                    font-size: clamp(12px, 1.5vw, 13px);
                    word-wrap: break-word;
                ">
                    Sorting
                </button>
                <button onclick="loadComparisonCategory('searching')" style="
                    padding: clamp(6px, 1vw, 8px) clamp(12px, 1.5vw, 16px);
                    background: ${category === 'searching' ? 'linear-gradient(45deg, #00f7ff, #00ccff)' : 'rgba(255, 255, 255, 0.05)'};
                    border: 2px solid ${category === 'searching' ? '#00f7ff' : 'rgba(255, 255, 255, 0.1)'};
                    border-radius: 6px;
                    color: ${category === 'searching' ? '#0a0a0f' : 'white'};
                    cursor: pointer;
                    font-weight: bold;
                    transition: all 0.3s ease;
                    font-size: clamp(12px, 1.5vw, 13px);
                    word-wrap: break-word;
                ">
                    Searching
                </button>
                <button onclick="loadComparisonCategory('graph')" style="
                    padding: clamp(6px, 1vw, 8px) clamp(12px, 1.5vw, 16px);
                    background: ${category === 'graph' ? 'linear-gradient(45deg, #00f7ff, #00ccff)' : 'rgba(255, 255, 255, 0.05)'};
                    border: 2px solid ${category === 'graph' ? '#00f7ff' : 'rgba(255, 255, 255, 0.1)'};
                    border-radius: 6px;
                    color: ${category === 'graph' ? '#0a0a0f' : 'white'};
                    cursor: pointer;
                    font-weight: bold;
                    transition: all 0.3s ease;
                    font-size: clamp(12px, 1.5vw, 13px);
                    word-wrap: break-word;
                ">
                    Graph
                </button>
            </div>
            
            <div style="margin-top: 10px; color: #aaa; text-align: center; max-width: 500px; font-size: clamp(12px, 1.5vw, 13px); line-height: 1.5; word-wrap: break-word;">
                Comparing algorithms helps choose the right one for your specific use case based on time complexity, space complexity, stability, and other factors.
            </div>
        </div>
        <div class="comparison-info" style="
            text-align: center;
            margin-top: 12px;
            color: #00f7ff;
            font-family: monospace;
            padding: 10px;
            background: rgba(0, 247, 255, 0.1);
            border-radius: 8px;
            font-size: clamp(0.9rem, 2vw, 1rem);
            min-height: 35px;
            width: 100%;
            box-sizing: border-box;
            word-wrap: break-word;
            overflow-wrap: break-word;
        ">
            <span id="comparisonStatus">Comparison: ${category} algorithms | Showing ${getComparisonData(category).length} algorithms</span>
        </div>
    `;
}

// ============================================
// HELPER FUNCTIONS - FIXED
// ============================================

function getGrowthRateDescription(algorithm) {
    switch(algorithm) {
        case 'constant': return 'Constant (does not grow with input)';
        case 'logarithmic': return 'Logarithmic (very slow growth)';
        case 'linear': return 'Linear (grows proportionally with input)';
        case 'quadratic': return 'Quadratic (grows with square of input)';
        case 'exponential': return 'Exponential (very fast growth)';
        default: return '';
    }
}

function getComparisonData(category) {
    switch(category) {
        case 'sorting':
            return [
                { name: 'Bubble Sort', time: 'O(n²)', space: 'O(1)', stable: true, inPlace: true },
                { name: 'Selection Sort', time: 'O(n²)', space: 'O(1)', stable: false, inPlace: true },
                { name: 'Insertion Sort', time: 'O(n²)', space: 'O(1)', stable: true, inPlace: true },
                { name: 'Merge Sort', time: 'O(n log n)', space: 'O(n)', stable: true, inPlace: false },
                { name: 'Quick Sort', time: 'O(n log n)', space: 'O(log n)', stable: false, inPlace: true }
            ];
        case 'searching':
            return [
                { name: 'Linear Search', time: 'O(n)', space: 'O(1)', stable: true, inPlace: true },
                { name: 'Binary Search', time: 'O(log n)', space: 'O(1)', stable: true, inPlace: true },
                { name: 'Jump Search', time: 'O(√n)', space: 'O(1)', stable: true, inPlace: true },
                { name: 'Interpolation Search', time: 'O(log log n)', space: 'O(1)', stable: true, inPlace: true }
            ];
        case 'graph':
            return [
                { name: 'BFS', time: 'O(V + E)', space: 'O(V)', stable: true, inPlace: false },
                { name: 'DFS', time: 'O(V + E)', space: 'O(V)', stable: true, inPlace: false },
                { name: "Dijkstra's", time: 'O(E log V)', space: 'O(V)', stable: true, inPlace: false },
                { name: "Prim's", time: 'O(E log V)', space: 'O(V)', stable: true, inPlace: false }
            ];
        default:
            return [];
    }
}

function getComplexityColor(complexity) {
    if (complexity.includes('O(1)')) return '#00f7ff';
    if (complexity.includes('O(log')) return '#00ccff';
    if (complexity.includes('O(n)')) return '#ffcc00';
    if (complexity.includes('O(n²)') || complexity.includes('O(V + E)')) return '#ff3366';
    if (complexity.includes('O(2ⁿ)') || complexity.includes('O(E log V)')) return '#cc33ff';
    return '#ffffff';
}

// ============================================
// ANIMATION FUNCTIONS - COMPLETELY FIXED
// ============================================

function playAnimation() {
    if (isAnimating) return;
    
    isAnimating = true;
    var playBtn = document.getElementById('playBtn');
    var pauseBtn = document.getElementById('pauseBtn');
    var stepBtn = document.getElementById('stepBtn');
    
    if (playBtn) playBtn.disabled = true;
    if (pauseBtn) pauseBtn.disabled = false;
    if (stepBtn) stepBtn.disabled = true;
    
    var speed = 1000 / animationSpeed;
    
    animationInterval = setInterval(function() {
        if (currentComponent) {
            performAnimationStep();
        }
    }, speed);
    
    showMessage('Animation started!', 'success');
}

function pauseAnimation() {
    isAnimating = false;
    var playBtn = document.getElementById('playBtn');
    var pauseBtn = document.getElementById('pauseBtn');
    var stepBtn = document.getElementById('stepBtn');
    
    if (playBtn) playBtn.disabled = false;
    if (pauseBtn) pauseBtn.disabled = true;
    if (stepBtn) stepBtn.disabled = false;
    
    if (animationInterval) {
        clearInterval(animationInterval);
        animationInterval = null;
    }
    
    showMessage('Animation paused', 'info');
}

function resetAnimation() {
    pauseAnimation();
    animationStep = 0;
    
    if (currentComponent && animationStates[currentComponent]) {
        var state = animationStates[currentComponent];
        state.step = 0;
        
        // Reset component-specific state
        if (currentComponent === 'array') {
            state.index = 0;
            state.comparing = [];
            state.swapping = [];
            state.searching = false;
            state.inserting = false;
            state.deleting = false;
            state.insertIndex = null;
            state.insertValue = null;
            state.deleteIndex = null;
            state.deleteValue = null;
            state.data = [...currentData];
        } else if (currentComponent === 'linkedlist') {
            state.currentIndex = -1;
            state.inserting = false;
            state.deleting = false;
            state.reversing = false;
            state.newValue = null;
            state.reversedNodes = [];
            state.isReversed = false;
            state.nodes = currentData.slice(0, Math.min(8, currentData.length));
        } else if (currentComponent === 'stack') {
            state.pushing = false;
            state.popping = false;
            state.peeking = false;
            state.newValue = null;
            state.peekValue = null;
            state.elements = currentData.slice(0, Math.min(6, currentData.length));
        } else if (currentComponent === 'queue') {
            state.enqueuing = false;
            state.dequeuing = false;
            state.peeking = false;
            state.newValue = null;
            state.peekValue = null;
            state.elements = currentData.slice(0, Math.min(6, currentData.length));
        } else if (currentComponent === 'tree') {
            state.current = null;
            state.visited = [];
            state.path = [];
            state.inserting = false;
            state.searchingFor = null;
            state.found = false;
            state.nodes = [];
        } else if (currentComponent === 'graph') {
            state.visited = [];
            state.queue = [];
            state.current = null;
            state.path = [];
            state.step = 0;
            state.parents = {};
            state.dfsStack = [];
        } else if (currentComponent === 'hashtable') {
            state.inserting = false;
            state.searching = false;
            state.deleting = false;
            state.foundIndex = -1;
            state.collisions = 0;
            state.table = [];
            for (var i = 0; i < state.size; i++) {
                state.table[i] = { key: null, value: null, chain: [] };
            }
            // Re-add some sample data
            var sampleData = currentData.slice(0, 6);
            sampleData.forEach((value, index) => {
                var hashIndex = value % state.size;
                if (state.table[hashIndex].key === null) {
                    state.table[hashIndex].key = 'Key' + index;
                    state.table[hashIndex].value = value;
                } else {
                    state.table[hashIndex].chain.push({ key: 'Key' + index, value: value });
                    state.collisions++;
                }
            });
        } else if (currentComponent === 'sorting') {
            state.i = 0;
            state.j = 0;
            state.sorted = [];
            state.comparing = [];
            state.swapping = [];
            state.minIndex = 0;
            state.key = 0;
            state.keyIndex = 0;
            state.comparisons = 0;
            state.swaps = 0;
            state.data = [...currentData];
            state.n = state.data.length;
        } else if (currentComponent === 'searching') {
            state.left = 0;
            state.right = state.data.length - 1;
            state.mid = 0;
            state.found = false;
            state.checking = [];
            state.comparisons = 0;
            state.currentIndex = 0;
            state.foundIndex = -1;
            if (state.algorithm === 'binary') {
                state.data = [...currentData].sort((a, b) => a - b);
            } else {
                state.data = [...currentData];
            }
            var randomIndex = Math.floor(Math.random() * state.data.length);
            state.target = state.data[randomIndex];
        } else if (currentComponent === 'dp') {
            state.step = 0;
            state.result = null;
            state.knapsackResult = null;
            state.lcsResult = null;
            state.calculating = false;
            state.currentStep = 0;
            state.memo = [0, 1];
        } else if (currentComponent === 'greedy') {
            state.step = 0;
            state.selected = [];
            state.cost = 0;
            state.currentItem = null;
            state.calculating = false;
            state.items = [];
            state.values = [];
            state.weights = [];
        } else if (currentComponent === 'recursion') {
            state.step = 0;
            state.result = null;
            state.finalResult = null;
            state.calculating = false;
            state.currentCall = null;
            state.callStack = [state.n];
            state.computedResults = {};
        }
    }
    
    if (currentComponent && componentData[currentComponent] && componentData[currentComponent].visualizer) {
        componentData[currentComponent].visualizer();
    }
    
    showMessage('Animation reset to beginning', 'info');
}

function stepAnimation() {
    if (!currentComponent) return;
    
    performAnimationStep();
    showMessage('Stepped forward one step', 'info');
}

function performAnimationStep() {
    animationStep++;
    
    if (!currentComponent) return;
    
    // Update component state
    var state = animationStates[currentComponent];
    if (state) {
        state.step++;
        
        // Update component-specific animation
        if (currentComponent === 'array') {
            animateArrayStep();
        } else if (currentComponent === 'linkedlist') {
            animateLinkedListStep();
        } else if (currentComponent === 'stack') {
            animateStackStep();
        } else if (currentComponent === 'queue') {
            animateQueueStep();
        } else if (currentComponent === 'tree') {
            animateTreeStep();
        } else if (currentComponent === 'graph') {
            animateGraphStep();
        } else if (currentComponent === 'hashtable') {
            animateHashTableStep();
        } else if (currentComponent === 'sorting') {
            animateSortingStep();
        } else if (currentComponent === 'searching') {
            animateSearchingStep();
        } else if (currentComponent === 'dp') {
            animateDPStep();
        } else if (currentComponent === 'greedy') {
            animateGreedyStep();
        } else if (currentComponent === 'recursion') {
            animateRecursionStep();
        } else {
            // For other components, just update visualization
            if (componentData[currentComponent] && componentData[currentComponent].visualizer) {
                componentData[currentComponent].visualizer();
            }
        }
    }
}

// Animation step functions for all components
function animateArrayStep() {
    var state = animationStates.array;
    var operation = state.operation;
    
    switch(operation) {
        case 'access':
            state.comparing = [];
            state.swapping = [];
            state.index = Math.floor(Math.random() * state.data.length);
            break;
            
        case 'search':
            if (state.index < state.data.length) {
                state.searching = true;
                state.comparing = [state.index];
                
                if (state.data[state.index] === state.target) {
                    state.searching = false;
                    showMessage(`Found ${state.target} at index ${state.index}!`, 'success');
                } else {
                    state.index++;
                }
            } else {
                state.searching = false;
                state.index = 0;
                showMessage(`${state.target} not found in array`, 'info');
                pauseAnimation();
            }
            break;
            
        case 'insert':
            if (!state.inserting) {
                state.inserting = true;
                state.insertIndex = Math.floor(Math.random() * (state.data.length + 1));
                state.insertValue = Math.floor(Math.random() * 90) + 10;
                state.comparing = [state.insertIndex];
            } else {
                // Insert the element
                state.data.splice(state.insertIndex, 0, state.insertValue);
                state.inserting = false;
                state.comparing = [];
                showMessage(`Inserted ${state.insertValue} at index ${state.insertIndex}`, 'success');
                pauseAnimation();
            }
            break;
            
        case 'delete':
            if (!state.deleting) {
                state.deleting = true;
                state.deleteIndex = Math.floor(Math.random() * state.data.length);
                state.deleteValue = state.data[state.deleteIndex];
                state.comparing = [state.deleteIndex];
            } else {
                // Delete the element
                state.data.splice(state.deleteIndex, 1);
                state.deleting = false;
                state.comparing = [];
                showMessage(`Deleted ${state.deleteValue} from index ${state.deleteIndex}`, 'success');
                pauseAnimation();
            }
            break;
    }
    
    visualizeArray();
}

function animateLinkedListStep() {
    var state = animationStates.linkedlist;
    var operation = state.operation;
    
    switch(operation) {
        case 'traverse':
            if (state.currentIndex < state.nodes.length - 1) {
                state.currentIndex++;
            } else {
                state.currentIndex = -1;
                showMessage('Traversal complete!', 'success');
                pauseAnimation();
            }
            break;
            
        case 'insert':
            if (!state.inserting) {
                state.inserting = true;
                state.newValue = Math.floor(Math.random() * 90) + 10;
            } else {
                state.nodes.unshift(state.newValue);
                state.inserting = false;
                showMessage(`Inserted ${state.newValue} at beginning`, 'success');
                pauseAnimation();
            }
            break;
            
        case 'delete':
            if (!state.deleting) {
                state.deleting = true;
            } else {
                if (state.nodes.length > 0) {
                    var deletedValue = state.nodes.shift();
                    state.deleting = false;
                    showMessage(`Deleted ${deletedValue} from beginning`, 'success');
                }
                pauseAnimation();
            }
            break;
            
        case 'reverse':
            if (!state.reversing) {
                state.reversing = true;
                state.reversedNodes = [...state.nodes].reverse();
            } else {
                state.nodes = [...state.reversedNodes];
                state.reversing = false;
                state.isReversed = !state.isReversed;
                showMessage('Linked list reversed!', 'success');
                pauseAnimation();
            }
            break;
    }
    
    visualizeLinkedList();
}

function animateStackStep() {
    var state = animationStates.stack;
    var operation = state.operation;
    
    switch(operation) {
        case 'push':
            if (!state.pushing) {
                state.pushing = true;
                state.newValue = Math.floor(Math.random() * 90) + 10;
            } else {
                state.elements.push(state.newValue);
                state.pushing = false;
                showMessage(`Pushed ${state.newValue} onto stack`, 'success');
                pauseAnimation();
            }
            break;
            
        case 'pop':
            if (!state.popping) {
                state.popping = true;
            } else {
                if (state.elements.length > 0) {
                    var poppedValue = state.elements.pop();
                    state.popping = false;
                    showMessage(`Popped ${poppedValue} from stack`, 'success');
                }
                pauseAnimation();
            }
            break;
            
        case 'peek':
            if (!state.peeking) {
                state.peeking = true;
                state.peekValue = state.elements.length > 0 ? state.elements[state.elements.length - 1] : null;
            } else {
                state.peeking = false;
                if (state.peekValue !== null) {
                    showMessage(`Top element is ${state.peekValue}`, 'info');
                } else {
                    showMessage('Stack is empty', 'info');
                }
                pauseAnimation();
            }
            break;
            
        case 'isempty':
            state.isEmpty = (state.elements.length === 0);
            showMessage(`Stack is ${state.isEmpty ? 'empty' : 'not empty'}`, 'info');
            pauseAnimation();
            break;
    }
    
    visualizeStack();
}

function animateQueueStep() {
    var state = animationStates.queue;
    var operation = state.operation;
    
    switch(operation) {
        case 'enqueue':
            if (!state.enqueuing) {
                state.enqueuing = true;
                state.newValue = Math.floor(Math.random() * 90) + 10;
            } else {
                if (state.elements.length < state.maxSize) {
                    state.elements.push(state.newValue);
                    state.enqueuing = false;
                    showMessage(`Enqueued ${state.newValue} to rear`, 'success');
                } else {
                    showMessage('Queue is full!', 'info');
                }
                pauseAnimation();
            }
            break;
            
        case 'dequeue':
            if (!state.dequeuing) {
                state.dequeuing = true;
            } else {
                if (state.elements.length > 0) {
                    var dequeuedValue = state.elements.shift();
                    state.dequeuing = false;
                    showMessage(`Dequeued ${dequeuedValue} from front`, 'success');
                } else {
                    showMessage('Queue is empty!', 'info');
                }
                pauseAnimation();
            }
            break;
            
        case 'peek':
            if (!state.peeking) {
                state.peeking = true;
                state.peekValue = state.elements.length > 0 ? state.elements[0] : null;
            } else {
                state.peeking = false;
                if (state.peekValue !== null) {
                    showMessage(`Front element is ${state.peekValue}`, 'info');
                } else {
                    showMessage('Queue is empty', 'info');
                }
                pauseAnimation();
            }
            break;
            
        case 'isfull':
            state.isFull = (state.elements.length >= state.maxSize);
            showMessage(`Queue is ${state.isFull ? 'full' : 'not full'} (${state.elements.length}/${state.maxSize})`, 'info');
            pauseAnimation();
            break;
    }
    
    visualizeQueue();
}

function animateTreeStep() {
    var state = animationStates.tree;
    var operation = state.operation;
    
    // Initialize nodes if empty
    if (state.nodes.length === 0) {
        var sortedData = [...currentData].sort((a, b) => a - b);
        var bstData = [];
        
        function createBalancedBST(arr, start, end) {
            if (start > end) return;
            var mid = Math.floor((start + end) / 2);
            bstData.push(arr[mid]);
            createBalancedBST(arr, start, mid - 1);
            createBalancedBST(arr, mid + 1, end);
        }
        
        createBalancedBST(sortedData, 0, Math.min(7, sortedData.length) - 1);
        state.nodes = bstData.slice(0, 7);
        state.root = bstData[0];
    }
    
    if (operation === 'search' && !state.searchingFor) {
        state.searchingFor = state.nodes[Math.floor(Math.random() * state.nodes.length)];
    }
    
    switch(operation) {
        case 'search':
            if (state.visited.length < state.nodes.length) {
                var nextNode = state.nodes[state.visited.length];
                state.current = nextNode;
                state.visited.push(nextNode);
                
                if (nextNode === state.searchingFor) {
                    state.found = true;
                    showMessage(`Found ${state.searchingFor} in BST!`, 'success');
                    pauseAnimation();
                }
            } else {
                state.current = null;
                if (!state.found) {
                    showMessage(`${state.searchingFor} not found in BST`, 'info');
                }
                pauseAnimation();
            }
            break;
            
        case 'insert':
            if (!state.inserting) {
                state.inserting = true;
                state.newValue = Math.floor(Math.random() * 90) + 10;
            } else {
                state.nodes.push(state.newValue);
                state.nodes.sort((a, b) => a - b);
                state.inserting = false;
                showMessage(`Inserted ${state.newValue} into BST`, 'success');
                pauseAnimation();
            }
            break;
            
        case 'traverse':
            if (state.visited.length < state.nodes.length) {
                var nextNode = state.nodes[state.visited.length];
                state.current = nextNode;
                state.visited.push(nextNode);
            } else {
                state.current = null;
                showMessage(`Traversal complete: ${state.visited.join(', ')}`, 'success');
                pauseAnimation();
            }
            break;
    }
    
    visualizeTree();
}

function animateGraphStep() {
    var state = animationStates.graph;
    var operation = state.operation;
    
    // Initialize graph if empty
    if (state.nodes.length === 0) {
        state.nodes = Array.from({length: 6}, (_, i) => i);
        state.edges = [
            [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 5]
        ];
        state.startNode = 0;
        state.targetNode = 5;
        state.parents = {};
        state.dfsStack = [];
    }
    
    switch(operation) {
        case 'bfs':
            if (state.queue.length === 0 && state.visited.length === 0) {
                state.queue.push(state.startNode);
                state.visited.push(state.startNode);
                state.parents[state.startNode] = -1;
                state.current = state.startNode;
            } else if (state.queue.length > 0) {
                state.current = state.queue.shift();
                
                // Check if we found the target
                if (state.current === state.targetNode) {
                    // Reconstruct path
                    state.path = [];
                    var current = state.targetNode;
                    while (current !== -1) {
                        state.path.unshift(current);
                        current = state.parents[current];
                    }
                    showMessage(`Found target node ${state.targetNode} using BFS! Path: ${state.path.join(' → ')}`, 'success');
                    pauseAnimation();
                    return;
                }
                
                // Add neighbors to queue
                state.edges.forEach(edge => {
                    if (edge[0] === state.current && !state.visited.includes(edge[1])) {
                        state.queue.push(edge[1]);
                        state.visited.push(edge[1]);
                        state.parents[edge[1]] = state.current;
                    }
                    if (edge[1] === state.current && !state.visited.includes(edge[0])) {
                        state.queue.push(edge[0]);
                        state.visited.push(edge[0]);
                        state.parents[edge[0]] = state.current;
                    }
                });
            } else {
                showMessage('BFS traversal complete!', 'success');
                pauseAnimation();
            }
            break;
            
        case 'dfs':
            if (state.dfsStack.length === 0 && state.visited.length === 0) {
                state.dfsStack.push(state.startNode);
                state.parents[state.startNode] = -1;
            }
            
            if (state.dfsStack.length > 0) {
                state.current = state.dfsStack.pop();
                
                if (!state.visited.includes(state.current)) {
                    state.visited.push(state.current);
                    
                    // Check if we found the target
                    if (state.current === state.targetNode) {
                        // Reconstruct path
                        state.path = [];
                        var current = state.targetNode;
                        while (current !== -1) {
                            state.path.unshift(current);
                            current = state.parents[current];
                        }
                        showMessage(`Found target node ${state.targetNode} using DFS! Path: ${state.path.join(' → ')}`, 'success');
                        pauseAnimation();
                        return;
                    }
                    
                    // Add unvisited neighbors to stack
                    var neighbors = [];
                    state.edges.forEach(edge => {
                        if (edge[0] === state.current && !state.visited.includes(edge[1])) {
                            neighbors.push(edge[1]);
                            state.parents[edge[1]] = state.current;
                        }
                        if (edge[1] === state.current && !state.visited.includes(edge[0])) {
                            neighbors.push(edge[0]);
                            state.parents[edge[0]] = state.current;
                        }
                    });
                    
                    // Add neighbors in reverse order for proper DFS visualization
                    neighbors.reverse().forEach(neighbor => {
                        if (!state.visited.includes(neighbor)) {
                            state.dfsStack.push(neighbor);
                        }
                    });
                }
            } else {
                showMessage('DFS traversal complete!', 'success');
                pauseAnimation();
            }
            break;
            
        case 'shortestpath':
            // Simple animation for shortest path (Dijkstra's-like)
            if (state.visited.length === 0) {
                state.queue.push({node: state.startNode, distance: 0});
                state.visited.push(state.startNode);
                state.parents[state.startNode] = -1;
                state.current = state.startNode;
            }
            
            if (state.queue.length > 0) {
                // Sort queue by distance (simulating priority queue)
                state.queue.sort((a, b) => a.distance - b.distance);
                var currentObj = state.queue.shift();
                state.current = currentObj.node;
                
                if (state.current === state.targetNode) {
                    // Reconstruct path
                    state.path = [];
                    var current = state.targetNode;
                    while (current !== -1) {
                        state.path.unshift(current);
                        current = state.parents[current];
                    }
                    showMessage(`Shortest path found: ${state.path.join(' → ')} | Distance: ${currentObj.distance}`, 'success');
                    pauseAnimation();
                    return;
                }
                
                // Process neighbors
                state.edges.forEach(edge => {
                    var neighbor = null;
                    if (edge[0] === state.current) neighbor = edge[1];
                    if (edge[1] === state.current) neighbor = edge[0];
                    
                    if (neighbor !== null && !state.visited.includes(neighbor)) {
                        state.queue.push({node: neighbor, distance: currentObj.distance + 1});
                        state.visited.push(neighbor);
                        state.parents[neighbor] = state.current;
                    }
                });
            } else {
                showMessage('Shortest path algorithm complete', 'info');
                pauseAnimation();
            }
            break;
    }
    
    visualizeGraph();
}

function animateHashTableStep() {
    var state = animationStates.hashtable;
    var operation = state.operation;
    
    switch(operation) {
        case 'insert':
            if (!state.inserting) {
                state.inserting = true;
                state.newKey = 'Key' + state.step;
                state.newValue = Math.floor(Math.random() * 90) + 10;
            } else {
                var hashIndex = state.newValue % state.size;
                if (state.table[hashIndex].key === null) {
                    state.table[hashIndex].key = state.newKey;
                    state.table[hashIndex].value = state.newValue;
                } else {
                    state.table[hashIndex].chain.push({ key: state.newKey, value: state.newValue });
                    state.collisions++;
                }
                state.inserting = false;
                showMessage(`Inserted ${state.newKey}: ${state.newValue} at index ${hashIndex}`, 'success');
                pauseAnimation();
            }
            break;
            
        case 'search':
            if (!state.searching) {
                state.searching = true;
                state.searchKey = 'Key' + Math.floor(Math.random() * 6);
            } else {
                // Simple search animation
                state.foundIndex = -1;
                for (var i = 0; i < state.size; i++) {
                    if (state.table[i].key === state.searchKey) {
                        state.foundIndex = i;
                        break;
                    }
                    // Check chain
                    for (var j = 0; j < state.table[i].chain.length; j++) {
                        if (state.table[i].chain[j].key === state.searchKey) {
                            state.foundIndex = i;
                            break;
                        }
                    }
                    if (state.foundIndex !== -1) break;
                }
                state.searching = false;
                if (state.foundIndex !== -1) {
                    showMessage(`Found ${state.searchKey} at index ${state.foundIndex}`, 'success');
                } else {
                    showMessage(`${state.searchKey} not found`, 'info');
                }
                pauseAnimation();
            }
            break;
            
        case 'delete':
            if (!state.deleting) {
                state.deleting = true;
                state.deleteKey = 'Key' + Math.floor(Math.random() * 6);
            } else {
                var deleted = false;
                for (var i = 0; i < state.size; i++) {
                    if (state.table[i].key === state.deleteKey) {
                        state.table[i].key = null;
                        state.table[i].value = null;
                        deleted = true;
                        break;
                    }
                    // Check chain
                    for (var j = 0; j < state.table[i].chain.length; j++) {
                        if (state.table[i].chain[j].key === state.deleteKey) {
                            state.table[i].chain.splice(j, 1);
                            deleted = true;
                            break;
                        }
                    }
                    if (deleted) break;
                }
                state.deleting = false;
                if (deleted) {
                    showMessage(`Deleted ${state.deleteKey} from hash table`, 'success');
                } else {
                    showMessage(`${state.deleteKey} not found for deletion`, 'info');
                }
                pauseAnimation();
            }
            break;
    }
    
    visualizeHashTable();
}

function animateSortingStep() {
    var state = animationStates.sorting;
    var algorithm = state.algorithm;
    
    if (state.sorted.length === state.data.length) {
        showMessage('Sorting complete!', 'success');
        pauseAnimation();
        return;
    }
    
    switch(algorithm) {
        case 'bubble':
            if (state.i < state.n - 1) {
                if (state.j < state.n - state.i - 1) {
                    state.comparing = [state.j, state.j + 1];
                    state.comparisons++;
                    
                    if (state.data[state.j] > state.data[state.j + 1]) {
                        // Swap
                        state.swapping = [state.j, state.j + 1];
                        var temp = state.data[state.j];
                        state.data[state.j] = state.data[state.j + 1];
                        state.data[state.j + 1] = temp;
                        state.swaps++;
                    }
                    state.j++;
                } else {
                    state.sorted.push(state.n - state.i - 1);
                    state.i++;
                    state.j = 0;
                    state.comparing = [];
                    state.swapping = [];
                }
            } else {
                // Mark all as sorted
                for (var i = 0; i < state.n; i++) {
                    if (!state.sorted.includes(i)) {
                        state.sorted.push(i);
                    }
                }
            }
            break;
            
        case 'selection':
            if (state.i < state.n - 1) {
                if (state.j === 0) {
                    state.minIndex = state.i;
                }
                
                if (state.j < state.n) {
                    state.comparing = [state.minIndex, state.j];
                    state.comparisons++;
                    
                    if (state.data[state.j] < state.data[state.minIndex]) {
                        state.minIndex = state.j;
                    }
                    state.j++;
                } else {
                    // Swap found minimum with first unsorted
                    if (state.minIndex !== state.i) {
                        state.swapping = [state.i, state.minIndex];
                        var temp = state.data[state.i];
                        state.data[state.i] = state.data[state.minIndex];
                        state.data[state.minIndex] = temp;
                        state.swaps++;
                    }
                    state.sorted.push(state.i);
                    state.i++;
                    state.j = state.i + 1;
                    state.comparing = [];
                    state.swapping = [];
                }
            } else {
                state.sorted.push(state.n - 1);
            }
            break;
            
        case 'insertion':
            if (state.i < state.n) {
                if (state.j === 0) {
                    state.key = state.data[state.i];
                    state.keyIndex = state.i;
                    state.j = state.i - 1;
                }
                
                if (state.j >= 0 && state.data[state.j] > state.key) {
                    state.comparing = [state.j, state.keyIndex];
                    state.comparisons++;
                    
                    // Shift element
                    state.data[state.j + 1] = state.data[state.j];
                    state.swapping = [state.j, state.j + 1];
                    state.j--;
                } else {
                    // Insert key
                    state.data[state.j + 1] = state.key;
                    state.sorted.push(state.i);
                    state.i++;
                    state.j = 0;
                    state.comparing = [];
                    state.swapping = [];
                }
            }
            break;
    }
    
    visualizeSorting();
}

function animateSearchingStep() {
    var state = animationStates.searching;
    var algorithm = state.algorithm;
    
    if (state.found) {
        showMessage(`Found ${state.target} at index ${state.foundIndex}!`, 'success');
        pauseAnimation();
        return;
    }
    
    switch(algorithm) {
        case 'linear':
            if (state.currentIndex < state.data.length) {
                state.checking = [state.currentIndex];
                state.comparisons++;
                
                if (state.data[state.currentIndex] === state.target) {
                    state.found = true;
                    state.foundIndex = state.currentIndex;
                } else {
                    state.currentIndex++;
                }
            } else {
                showMessage(`${state.target} not found in array`, 'info');
                pauseAnimation();
            }
            break;
            
        case 'binary':
            if (state.left <= state.right) {
                state.mid = Math.floor((state.left + state.right) / 2);
                state.checking = [state.mid];
                state.comparisons++;
                
                if (state.data[state.mid] === state.target) {
                    state.found = true;
                    state.foundIndex = state.mid;
                } else if (state.data[state.mid] < state.target) {
                    state.left = state.mid + 1;
                } else {
                    state.right = state.mid - 1;
                }
            } else {
                showMessage(`${state.target} not found in array`, 'info');
                pauseAnimation();
            }
            break;
    }
    
    visualizeSearching();
}

function animateDPStep() {
    var state = animationStates.dp;
    var algorithm = state.algorithm;
    
    if (state.currentStep >= state.maxSteps) {
        // Calculate final results
        switch(algorithm) {
            case 'fibonacci':
                state.result = state.memo[state.n];
                state.finalResult = state.result;
                showMessage(`Fibonacci(${state.n}) = ${state.result} computed successfully!`, 'success');
                break;
            case 'knapsack':
                // Simple knapsack calculation
                var n = state.values.length;
                var K = Array(state.capacity + 1).fill(0);
                
                for (var i = 0; i <= n; i++) {
                    for (var w = 0; w <= state.capacity; w++) {
                        if (i === 0 || w === 0) {
                            K[w] = 0;
                        } else if (state.weights[i-1] <= w) {
                            K[w] = Math.max(state.values[i-1] + K[w-state.weights[i-1]], K[w]);
                        }
                    }
                }
                state.knapsackResult = K[state.capacity];
                state.finalResult = state.knapsackResult;
                showMessage(`Knapsack Result: Maximum value = ${state.knapsackResult} with capacity ${state.capacity}`, 'success');
                break;
            case 'lcs':
                // LCS calculation
                var m = state.str1.length;
                var n = state.str2.length;
                var L = Array(m+1).fill().map(() => Array(n+1).fill(0));
                
                for (var i = 0; i <= m; i++) {
                    for (var j = 0; j <= n; j++) {
                        if (i === 0 || j === 0) {
                            L[i][j] = 0;
                        } else if (state.str1[i-1] === state.str2[j-1]) {
                            L[i][j] = L[i-1][j-1] + 1;
                        } else {
                            L[i][j] = Math.max(L[i-1][j], L[i][j-1]);
                        }
                    }
                }
                
                // Reconstruct LCS string
                var index = L[m][n];
                var lcs = Array(index).fill('');
                var i = m, j = n;
                while (i > 0 && j > 0) {
                    if (state.str1[i-1] === state.str2[j-1]) {
                        lcs[index-1] = state.str1[i-1];
                        i--;
                        j--;
                        index--;
                    } else if (L[i-1][j] > L[i][j-1]) {
                        i--;
                    } else {
                        j--;
                    }
                }
                state.lcsResult = lcs.join('');
                state.finalResult = state.lcsResult;
                showMessage(`LCS Result: "${state.str1}" and "${state.str2}" = "${state.lcsResult}" (Length: ${state.lcsResult.length})`, 'success');
                break;
        }
        
        pauseAnimation();
        return;
    }
    
    state.currentStep++;
    
    if (algorithm === 'fibonacci') {
        if (state.memo.length <= state.n) {
            var nextIndex = state.memo.length;
            state.memo[nextIndex] = state.memo[nextIndex-1] + state.memo[nextIndex-2];
        }
    }
    
    visualizeDP();
}

function animateGreedyStep() {
    var state = animationStates.greedy;
    var algorithm = state.algorithm;
    
    if (state.step >= state.maxSteps) {
        showMessage(`Greedy ${algorithm} algorithm complete! Total ${algorithm === 'knapsack' ? 'value' : 'cost'}: ${state.cost}`, 'success');
        pauseAnimation();
        return;
    }
    
    state.step++;
    
    switch(algorithm) {
        case 'prim':
            if (state.selected.length === 0) {
                state.selected.push(0); // Start with first node
            } else if (state.selected.length < 4) {
                var nextNode = state.selected.length;
                state.selected.push(nextNode);
                state.cost += Math.floor(Math.random() * 20) + 10;
            }
            break;
            
        case 'huffman':
        case 'activity':
            if (state.selected.length < 4) {
                var nextItem = state.selected.length;
                state.selected.push(nextItem);
                state.cost += state.values[nextItem] || Math.floor(Math.random() * 20) + 10;
            }
            break;
    }
    
    visualizeGreedy();
}

function animateRecursionStep() {
    var state = animationStates.recursion;
    var algorithm = state.algorithm;
    
    if (state.step >= state.maxSteps) {
        // Calculate final result based on algorithm
        switch(algorithm) {
            case 'factorial':
                var result = 1;
                for (var i = 2; i <= state.n; i++) {
                    result *= i;
                }
                state.finalResult = result;
                state.computedResults[state.n] = result;
                break;
            case 'fibonacci':
                if (state.n === 0) {
                    state.finalResult = 0;
                    state.computedResults[0] = 0;
                } else if (state.n === 1) {
                    state.finalResult = 1;
                    state.computedResults[1] = 1;
                } else {
                    var fib = [0, 1];
                    for (var i = 2; i <= state.n; i++) {
                        fib[i] = fib[i-1] + fib[i-2];
                        state.computedResults[i] = fib[i];
                    }
                    state.finalResult = fib[state.n];
                }
                break;
            case 'towers':
                state.finalResult = Math.pow(2, state.n) - 1; // Minimum moves for Tower of Hanoi
                break;
        }
        
        showMessage(`Computed ${algorithm}(${state.n}) = ${state.finalResult} recursively`, 'success');
        pauseAnimation();
        return;
    }
    
    state.step++;
    
    // Simulate recursive calls
    if (state.callStack.length > 0) {
        state.currentCall = state.callStack[state.callStack.length - 1];
        
        if (typeof state.currentCall === 'number' && state.currentCall > 1) {
            // Push smaller calls
            if (algorithm === 'fibonacci') {
                if (!state.computedResults[state.currentCall - 1]) {
                    state.callStack.push(state.currentCall - 1);
                }
                if (!state.computedResults[state.currentCall - 2]) {
                    state.callStack.push(state.currentCall - 2);
                }
            } else {
                if (!state.computedResults[state.currentCall - 1]) {
                    state.callStack.push(state.currentCall - 1);
                }
            }
        } else if (typeof state.currentCall === 'number' && (state.currentCall === 0 || state.currentCall === 1)) {
            // Base case reached, compute and store result
            if (algorithm === 'factorial') {
                state.computedResults[state.currentCall] = 1;
            } else if (algorithm === 'fibonacci') {
                state.computedResults[state.currentCall] = state.currentCall;
            }
            state.callStack.pop();
            
            // If we have computed both children for Fibonacci, compute parent
            if (algorithm === 'fibonacci' && state.callStack.length > 0) {
                var parent = state.callStack[state.callStack.length - 1];
                if (typeof parent === 'number' && parent > 1) {
                    if (state.computedResults[parent - 1] !== undefined && state.computedResults[parent - 2] !== undefined) {
                        state.computedResults[parent] = state.computedResults[parent - 1] + state.computedResults[parent - 2];
                        state.callStack.pop();
                    }
                }
            }
        }
    }
    
    visualizeRecursion();
}

// ============================================
// UTILITY FUNCTIONS - FIXED
// ============================================

function generateRandomData() {
    currentData = [];
    for (var i = 0; i < dataSize; i++) {
        // Generate diverse data between 10-99
        currentData.push(Math.floor(Math.random() * 90) + 10);
    }
    return currentData;
}

function toggleCategory(categoryId) {
    var category = document.getElementById(categoryId + '-category');
    if (!category) return;
    
    var icon = category.previousElementSibling.querySelector('.fa-chevron-down');
    if (!icon) return;
    
    if (category.classList.contains('show')) {
        category.classList.remove('show');
        icon.style.transform = 'rotate(0deg)';
    } else {
        category.classList.add('show');
        icon.style.transform = 'rotate(180deg)';
    }
}

function searchComponents() {
    var searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    var navButtons = document.querySelectorAll('.nav-btn');
    var foundAny = false;
    
    navButtons.forEach(function(button) {
        var text = button.textContent.toLowerCase();
        if (searchTerm === '' || text.includes(searchTerm)) {
            button.style.display = 'flex';
            button.style.opacity = '1';
            foundAny = true;
        } else {
            button.style.display = 'none';
            button.style.opacity = '0';
        }
    });
    
    if (searchTerm !== '' && !foundAny) {
        showMessage('No DSA topics found for: ' + searchTerm, 'info');
    }
}

function toggleTheme() {
    var body = document.body;
    var themeBtn = document.getElementById('themeBtn');
    var icon = themeBtn.querySelector('i');
    
    body.classList.toggle('light-theme');
    
    if (body.classList.contains('light-theme')) {
        icon.className = 'fas fa-sun';
        showMessage('Switched to Light Theme', 'info');
    } else {
        icon.className = 'fas fa-moon';
        showMessage('Switched to Dark Theme', 'info');
    }
}

function updateSpeed() {
    var speedSlider = document.getElementById('speedSlider');
    var speedValue = document.getElementById('speedValue');
    
    if (speedSlider) {
        animationSpeed = parseInt(speedSlider.value);
    }
    
    if (speedValue) {
        speedValue.textContent = animationSpeed + 'x';
    }
    
    if (isAnimating) {
        pauseAnimation();
        setTimeout(playAnimation, 100);
    }
}

function updateSize() {
    var sizeSlider = document.getElementById('sizeSlider');
    var sizeValue = document.getElementById('sizeValue');
    
    if (sizeSlider) {
        dataSize = parseInt(sizeSlider.value);
    }
    
    if (sizeValue) {
        sizeValue.textContent = dataSize;
    }
    
    generateRandomData();
    
    if (currentComponent && componentData[currentComponent] && componentData[currentComponent].visualizer) {
        componentData[currentComponent].visualizer();
    }
    
    showMessage('Data size updated to ' + dataSize + ' elements', 'info');
}

function showMessage(message, type) {
    // Remove existing messages
    var existingMessages = document.querySelectorAll('.floating-message');
    existingMessages.forEach(msg => msg.remove());
    
    var colors = {
        info: '#00f7ff',
        warning: '#ffcc00',
        error: '#ff6b6b',
        success: '#00f7ff'
    };
    
    var messageDiv = document.createElement('div');
    messageDiv.className = 'floating-message';
    messageDiv.textContent = message;
    messageDiv.style.background = colors[type] || colors.info;
    messageDiv.style.color = type === 'info' || type === 'success' ? '#0a0a0f' : '#ffffff';
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '20px';
    messageDiv.style.right = '20px';
    messageDiv.style.padding = '12px 16px';
    messageDiv.style.borderRadius = '8px';
    messageDiv.style.fontWeight = 'bold';
    messageDiv.style.zIndex = '9999';
    messageDiv.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
    messageDiv.style.animation = 'slideIn 0.3s ease';
    messageDiv.style.fontSize = '14px';
    messageDiv.style.maxWidth = 'min(400px, 90vw)';
    messageDiv.style.wordWrap = 'break-word';
    messageDiv.style.overflowWrap = 'break-word';
    
    document.body.appendChild(messageDiv);
    
    setTimeout(function() {
        if (messageDiv.parentNode) {
            messageDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }
    }, 3000);
}

function showModal(modalId) {
    var modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function hideModal(modalId) {
    var modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

function showEnhancedSettings() {
    var settingsHtml = `
        <div style="padding: 15px; max-width: 450px; margin: auto; font-size: 14px;">
            <h2 style="color: #00f7ff; margin-bottom: 15px; font-family: 'Orbitron', sans-serif; font-size: 1.8rem;">
                <i class="fas fa-cogs"></i> Settings
            </h2>
            
            <div style="margin-bottom: 15px; background: rgba(255, 255, 255, 0.05); padding: 12px; border-radius: 8px;">
                <label style="display: block; margin-bottom: 6px; color: #aaa; font-weight: bold; font-size: 13px;">Animation Speed</label>
                <input type="range" min="1" max="20" value="${animationSpeed}" 
                       style="width: 100%; margin: 8px 0;" onchange="updateSpeedFromSettings(this.value)">
                <div style="display: flex; justify-content: space-between; color: #aaa; font-size: 13px;">
                    <span><i class="fas fa-turtle"></i> Slow</span>
                    <span id="currentSpeed">${animationSpeed}x</span>
                    <span>Fast <i class="fas fa-rabbit"></i></span>
                </div>
            </div>
            
            <div style="margin-bottom: 15px; background: rgba(255, 255, 255, 0.05); padding: 12px; border-radius: 8px;">
                <label style="display: block; margin-bottom: 6px; color: #aaa; font-weight: bold; font-size: 13px;">Data Size</label>
                <input type="range" min="5" max="30" value="${dataSize}" 
                       style="width: 100%; margin: 8px 0;" onchange="updateSizeFromSettings(this.value)">
                <div style="display: flex; justify-content: space-between; color: #aaa; font-size: 13px;">
                    <span><i class="fas fa-compress"></i> Small</span>
                    <span id="currentSize">${dataSize} elements</span>
                    <span>Large <i class="fas fa-expand"></i></span>
                </div>
            </div>
            
            <div style="margin-bottom: 15px; background: rgba(255, 255, 255, 0.05); padding: 12px; border-radius: 8px;">
                <label style="display: block; margin-bottom: 8px; color: #aaa; font-weight: bold; font-size: 13px;">Theme</label>
                <div style="display: flex; gap: 8px;">
                    <button onclick="setTheme('dark')" 
                            style="flex: 1; padding: 10px; background: #0a0a0f; color: #00f7ff; 
                                   border: 2px solid #00f7ff; border-radius: 6px; cursor: pointer;
                                   font-weight: bold; transition: all 0.3s ease; font-size: 13px;">
                        <i class="fas fa-moon"></i> Dark
                    </button>
                    <button onclick="setTheme('light')" 
                            style="flex: 1; padding: 10px; background: #f0f0f0; color: #0066ff; 
                                   border: 2px solid #0066ff; border-radius: 6px; cursor: pointer;
                                   font-weight: bold; transition: all 0.3s ease; font-size: 13px;">
                        <i class="fas fa-sun"></i> Light
                    </button>
                </div>
            </div>
            
            <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid rgba(255,255,255,0.1);">
                <button onclick="resetAllSettings()" 
                        style="width: 100%; padding: 12px; background: linear-gradient(45deg, #ff3366, #ff0066); 
                               color: white; border: none; border-radius: 6px; cursor: pointer;
                               font-weight: bold; font-size: 14px; transition: all 0.3s ease;">
                    <i class="fas fa-redo"></i> Reset All Settings
                </button>
            </div>
        </div>
    `;
    
    showModalWithContent('Settings', settingsHtml);
}

function showModalWithContent(title, content) {
    var modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    var modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    modalContent.innerHTML = `
        <span class="close" onclick="this.parentElement.parentElement.remove()" style="
            position: absolute;
            right: 12px;
            top: 8px;
            color: #00f7ff;
            font-size: 24px;
            font-weight: bold;
            cursor: pointer;
            z-index: 1;
            background: rgba(0, 247, 255, 0.1);
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
        ">&times;</span>
        <h2 style="padding: 15px 15px 0; color: #00f7ff; margin: 0; font-size: 1.6rem; word-wrap: break-word;">${title}</h2>
        ${content}
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Close when clicking outside
    modal.onclick = function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    };
}

function updateSpeedFromSettings(value) {
    animationSpeed = parseInt(value);
    document.getElementById('speedSlider').value = value;
    document.getElementById('speedValue').textContent = value + 'x';
    
    var currentSpeed = document.getElementById('currentSpeed');
    if (currentSpeed) {
        currentSpeed.textContent = value + 'x';
    }
    
    if (isAnimating) {
        pauseAnimation();
        setTimeout(playAnimation, 100);
    }
}

function updateSizeFromSettings(value) {
    dataSize = parseInt(value);
    document.getElementById('sizeSlider').value = value;
    document.getElementById('sizeValue').textContent = value;
    
    var currentSize = document.getElementById('currentSize');
    if (currentSize) {
        currentSize.textContent = value + ' elements';
    }
    
    generateRandomData();
    
    if (currentComponent && componentData[currentComponent] && componentData[currentComponent].visualizer) {
        componentData[currentComponent].visualizer();
    }
}

function setTheme(theme) {
    var body = document.body;
    var themeBtn = document.getElementById('themeBtn');
    
    if (theme === 'light') {
        body.classList.add('light-theme');
        if (themeBtn) themeBtn.querySelector('i').className = 'fas fa-sun';
        showMessage('Switched to Light Theme', 'success');
    } else {
        body.classList.remove('light-theme');
        if (themeBtn) themeBtn.querySelector('i').className = 'fas fa-moon';
        showMessage('Switched to Dark Theme', 'success');
    }
}

function resetAllSettings() {
    animationSpeed = 5;
    dataSize = 10;
    
    document.getElementById('speedSlider').value = animationSpeed;
    document.getElementById('sizeSlider').value = dataSize;
    document.getElementById('speedValue').textContent = animationSpeed + 'x';
    document.getElementById('sizeValue').textContent = dataSize;
    
    setTheme('dark');
    generateRandomData();
    
    if (currentComponent && componentData[currentComponent] && componentData[currentComponent].visualizer) {
        componentData[currentComponent].visualizer();
    }
    
    showMessage('All settings have been reset to defaults', 'success');
    
    // Close settings modal
    var modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

function loadComparisonCategory(category) {
    currentAlgorithm = category;
    visualizeComparison();
}

function loadBigOAlgorithm(algorithm) {
    currentAlgorithm = algorithm;
    animationStates.bigo.algorithm = algorithm;
    animationStates.bigo.nValues = [];
    animationStates.bigo.timeValues = [];
    visualizeBigO();
}

function updateComplexityDisplay(data) {
    var timeComplexity = document.getElementById('time-complexity');
    var spaceComplexity = document.getElementById('space-complexity');
    
    if (!timeComplexity || !spaceComplexity) return;
    
    // Clear any animation from previous
    timeComplexity.style.animation = 'none';
    spaceComplexity.style.animation = 'none';
    
    // Force reflow to restart animation
    void timeComplexity.offsetWidth;
    void spaceComplexity.offsetWidth;
    
    if (data.timeComplexity && typeof data.timeComplexity === 'object') {
        var timeHtml = '<div style="display: flex; flex-direction: column; gap: 4px; font-size: 14px;">';
        for (var op in data.timeComplexity) {
            timeHtml += `<div style="display: flex; justify-content: space-between; word-wrap: break-word;"><span>${op}:</span> <span style="color: #00f7ff; margin-left: 8px;">${data.timeComplexity[op]}</span></div>`;
        }
        timeHtml += '</div>';
        timeComplexity.innerHTML = timeHtml;
    } else {
        timeComplexity.textContent = data.timeComplexity || '-';
        timeComplexity.style.fontSize = '1.8rem';
    }
    
    if (data.spaceComplexity && typeof data.spaceComplexity === 'object') {
        var spaceHtml = '<div style="display: flex; flex-direction: column; gap: 4px; font-size: 14px;">';
        for (var algo in data.spaceComplexity) {
            spaceHtml += `<div style="display: flex; justify-content: space-between; word-wrap: break-word;"><span>${algo}:</span> <span style="color: #00f7ff; margin-left: 8px;">${data.spaceComplexity[algo]}</span></div>`;
        }
        spaceHtml += '</div>';
        spaceComplexity.innerHTML = spaceHtml;
    } else {
        spaceComplexity.textContent = data.spaceComplexity || '-';
        spaceComplexity.style.fontSize = '1.8rem';
    }
    
    // Restart animation
    timeComplexity.style.animation = 'glow 2s infinite';
    spaceComplexity.style.animation = 'glow 2s infinite';
}

function showExplanationPanel(data) {
    var explanationPanel = document.getElementById('explanationPanel');
    var explanationContent = document.getElementById('explanationContent');
    
    if (!explanationPanel || !explanationContent) return;
    
    var explanation = `
        <h4 style="color: #00f7ff; margin-bottom: 15px; font-size: 1.2rem; display: flex; align-items: center; gap: 10px; word-wrap: break-word;">
            <i class="fas fa-graduation-cap"></i> Detailed Information:
        </h4>
        <div style="display: flex; flex-direction: column; gap: 1.2rem;">
            <div style="background: rgba(255, 255, 255, 0.05); padding: 1.2rem; border-radius: 8px; border-left: 4px solid #00f7ff;">
                <h5 style="color: #00f7ff; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 10px; font-size: 1rem;">
                    <i class="fas fa-cogs"></i> How it Works:
                </h5>
                <p style="color: #aaa; line-height: 1.6; word-wrap: break-word;">${data.detailedInfo?.working || data.description}</p>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                <div style="background: rgba(255, 255, 255, 0.03); padding: 1.2rem; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.1);">
                    <h5 style="color: #00f7ff; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 10px; font-size: 1rem;">
                        <i class="fas fa-check-circle"></i> Advantages:
                    </h5>
                    <p style="color: #aaa; line-height: 1.6; word-wrap: break-word;">${data.detailedInfo?.advantages || 'Fast access, memory efficient'}</p>
                </div>
                <div style="background: rgba(255, 255, 255, 0.03); padding: 1.2rem; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.1);">
                    <h5 style="color: #00f7ff; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 10px; font-size: 1rem;">
                        <i class="fas fa-exclamation-circle"></i> Disadvantages:
                    </h5>
                    <p style="color: #aaa; line-height: 1.6; word-wrap: break-word;">${data.detailedInfo?.disadvantages || 'Fixed size, expensive insertion/deletion'}</p>
                </div>
            </div>
            <div style="background: rgba(255, 255, 255, 0.05); padding: 1.2rem; border-radius: 8px; border-left: 4px solid #00f7ff;">
                <h5 style="color: #00f7ff; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 10px; font-size: 1rem;">
                    <i class="fas fa-globe"></i> Real-World Applications:
                </h5>
                <p style="color: #aaa; line-height: 1.6; word-wrap: break-word;">${data.detailedInfo?.realWorld || data.useCases}</p>
            </div>
        </div>
    `;
    
    explanationContent.innerHTML = explanation;
    
    // Set use cases
    var useCases = document.getElementById('useCases');
    if (useCases) {
        useCases.innerHTML = `
            <h4 style="color: #00f7ff; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 10px; font-size: 1rem; word-wrap: break-word;">
                <i class="fas fa-lightbulb"></i> Use Cases:
            </h4>
            <p style="color: #aaa; line-height: 1.6; word-wrap: break-word;">${data.useCases || 'Various applications in computer science and software engineering'}</p>
        `;
    }
    
    explanationPanel.classList.add('active');
}

function showComponentControls(controlNames, component) {
    var algorithmControls = document.getElementById('algorithmControls');
    if (!algorithmControls) return;
    
    algorithmControls.innerHTML = '';
    algorithmControls.classList.add('active');
    
    controlNames.forEach(function(control) {
        var btn = document.createElement('button');
        btn.className = 'control-btn';
        btn.innerHTML = '<i class="fas fa-play"></i> ' + control.charAt(0).toUpperCase() + control.slice(1);
        
        btn.onclick = function() {
            // Reset animation
            resetAnimation();
            
            // Set current algorithm/operation
            currentAlgorithm = control;
            if (animationStates[component]) {
                animationStates[component].algorithm = control;
                animationStates[component].operation = control;
                animationStates[component].step = 0;
                
                // Reset component-specific states
                if (component === 'searching' && control === 'binary') {
                    animationStates[component].data = [...currentData].sort((a, b) => a - b);
                    animationStates[component].left = 0;
                    animationStates[component].right = animationStates[component].data.length - 1;
                }
                
                // Reset DP results
                if (component === 'dp') {
                    animationStates[component].result = null;
                    animationStates[component].knapsackResult = null;
                    animationStates[component].lcsResult = null;
                    animationStates[component].currentStep = 0;
                    animationStates[component].memo = [0, 1];
                }
                
                // Reset recursion results
                if (component === 'recursion') {
                    animationStates[component].result = null;
                    animationStates[component].finalResult = null;
                    animationStates[component].callStack = [animationStates[component].n];
                    animationStates[component].computedResults = {};
                }
                
                // Reset graph path
                if (component === 'graph') {
                    animationStates[component].path = [];
                    animationStates[component].visited = [];
                    animationStates[component].queue = [];
                    animationStates[component].dfsStack = [];
                    animationStates[component].parents = {};
                    animationStates[component].current = null;
                }
            }
            
            // Reset and start visualization
            if (componentData[component] && componentData[component].visualizer) {
                componentData[component].visualizer();
            }
            
            // Update active control button
            var controlBtns = algorithmControls.querySelectorAll('.control-btn');
            controlBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            showMessage(`Selected ${control} operation. Click Play to start animation.`, 'info');
        };
        
        algorithmControls.appendChild(btn);
    });
    
    // Activate first button
    if (algorithmControls.firstChild) {
        algorithmControls.firstChild.classList.add('active');
    }
}

function showAlgorithmDetails(algorithmName) {
    showMessage(`Details for ${algorithmName} - See explanation panel for more information`, 'info');
}

// ============================================
// RESPONSIVE CSS STYLES - IMPROVED
// ============================================

// Add CSS animations and responsive styles
var style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes glow {
        0%, 100% { box-shadow: 0 0 5px #00f7ff; }
        50% { box-shadow: 0 0 15px #00f7ff; }
    }
    
    .control-btn.active {
        background: linear-gradient(45deg, #00f7ff, #00ccff) !important;
        transform: scale(1.05) !important;
        box-shadow: 0 0 12px rgba(0, 247, 255, 0.5) !important;
    }
    
    .nav-btn.active {
        background: linear-gradient(45deg, #00f7ff, #00ccff) !important;
        color: #0a0a0f !important;
        box-shadow: 0 0 12px rgba(0, 247, 255, 0.5) !important;
    }
    
    /* Enhanced responsive styles for JS-generated content */
    @media (max-width: 1200px) {
        .array-container, .linkedlist-container, .stack-container, .queue-container,
        .tree-container, .graph-container, .hashtable-container, .sorting-container,
        .searching-container, .dp-container, .greedy-container, .recursion-container,
        .bigo-container, .comparison-container {
            padding: 12px !important;
            max-height: 300px !important;
        }
        
        h3 {
            font-size: 1.5rem !important;
        }
    }
    
    @media (max-width: 992px) {
        .array-info, .linkedlist-info, .stack-info, .queue-info, 
        .tree-info, .graph-info, .hashtable-info, .sorting-info,
        .searching-info, .dp-info, .greedy-info, .recursion-info,
        .bigo-info, .comparison-info {
            font-size: 0.9rem !important;
            padding: 8px !important;
            min-height: 30px !important;
        }
        
        h3 {
            font-size: 1.3rem !important;
            margin-bottom: 12px !important;
            padding: 0 10px !important;
        }
        
        .graph-container > div > div {
            min-width: 100px !important;
            padding: 6px 8px !important;
        }
        
        .hashtable-container > div > div {
            min-width: 80px !important;
        }
        
        .dp-container > div > div {
            min-width: 70px !important;
            padding: 6px 8px !important;
            min-height: 55px !important;
        }
        
        .greedy-container > div > div {
            min-width: 80px !important;
        }
        
        .recursion-container > div > div {
            min-width: 70px !important;
        }
        
        .bigo-container .grid {
            grid-template-columns: repeat(3, 1fr) !important;
        }
        
        .stack-container {
            width: 100px !important;
            height: 220px !important;
        }
        
        .queue-element {
            width: 35px !important;
            height: 35px !important;
            font-size: 11px !important;
            margin: 0 5px !important;
        }
    }
    
    @media (max-width: 768px) {
        .array-info, .linkedlist-info, .stack-info, .queue-info, 
        .tree-info, .graph-info, .hashtable-info, .sorting-info,
        .searching-info, .dp-info, .greedy-info, .recursion-info,
        .bigo-info, .comparison-info {
            font-size: 0.85rem !important;
            padding: 8px !important;
            min-height: 28px !important;
        }
        
        h3 {
            font-size: 1.2rem !important;
            margin-bottom: 10px !important;
            padding: 0 8px !important;
        }
        
        .graph-container > div > div {
            min-width: 90px !important;
            padding: 5px 6px !important;
            font-size: 0.8rem !important;
        }
        
        .hashtable-slots {
            grid-template-columns: repeat(3, 1fr) !important;
        }
        
        .dp-container > div > div {
            min-width: 60px !important;
            padding: 5px 6px !important;
            font-size: 0.85rem !important;
            min-height: 50px !important;
        }
        
        .greedy-items {
            grid-template-columns: repeat(2, 1fr) !important;
        }
        
        .bigo-container .grid {
            grid-template-columns: repeat(2, 1fr) !important;
        }
        
        .comparison-container table {
            min-width: 400px !important;
            font-size: 0.85rem !important;
        }
        
        .stack-container {
            width: 90px !important;
            height: 200px !important;
        }
        
        .queue-element {
            width: 35px !important;
            height: 35px !important;
            font-size: 11px !important;
            margin: 0 5px !important;
        }
        
        .floating-message {
            font-size: 13px !important;
            padding: 10px 14px !important;
            max-width: 80vw !important;
        }
        
        .linkedlist-node .node-data {
            width: 40px !important;
            height: 40px !important;
            font-size: 12px !important;
        }
        
        .tree-node > div {
            width: 35px !important;
            height: 35px !important;
            font-size: 12px !important;
        }
        
        .graph-node > div {
            width: 35px !important;
            height: 35px !important;
            font-size: 12px !important;
        }
    }
    
    @media (max-width: 576px) {
        .array-info, .linkedlist-info, .stack-info, .queue-info, 
        .tree-info, .graph-info, .hashtable-info, .sorting-info,
        .searching-info, .dp-info, .greedy-info, .recursion-info,
        .bigo-info, .comparison-info {
            font-size: 0.8rem !important;
            padding: 6px !important;
            min-height: 26px !important;
        }
        
        h3 {
            font-size: 1.1rem !important;
            margin-bottom: 8px !important;
            padding: 0 5px !important;
        }
        
        .graph-container > div > div {
            min-width: 70px !important;
            padding: 4px 5px !important;
            font-size: 0.75rem !important;
        }
        
        .hashtable-slots {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 5px !important;
        }
        
        .dp-container > div > div {
            min-width: 50px !important;
            padding: 4px 5px !important;
            font-size: 0.8rem !important;
            min-height: 45px !important;
        }
        
        .greedy-items {
            grid-template-columns: 1fr !important;
        }
        
        .bigo-container .grid {
            grid-template-columns: 1fr !important;
        }
        
        .comparison-container table {
            min-width: 300px !important;
            font-size: 0.75rem !important;
        }
        
        .stack-container {
            width: 80px !important;
            height: 180px !important;
        }
        
        .queue-element {
            width: 30px !important;
            height: 30px !important;
            font-size: 10px !important;
            margin: 0 3px !important;
        }
        
        .linkedlist-node .node-data {
            width: 35px !important;
            height: 35px !important;
            font-size: 10px !important;
        }
        
        .tree-node > div {
            width: 30px !important;
            height: 30px !important;
            font-size: 10px !important;
        }
        
        .graph-node > div {
            width: 30px !important;
            height: 30px !important;
            font-size: 10px !important;
        }
        
        .floating-message {
            font-size: 12px !important;
            padding: 8px 12px !important;
            max-width: 85vw !important;
            top: 10px !important;
            right: 10px !important;
        }
        
        .array-element {
            width: 35px !important;
            height: 35px !important;
            font-size: 11px !important;
        }
        
        .sorting-bar, .searching-bar {
            width: 18px !important;
            font-size: 10px !important;
        }
    }
    
    @media (max-width: 400px) {
        .hashtable-slots {
            grid-template-columns: 1fr !important;
        }
        
        .comparison-container table {
            min-width: 280px !important;
            font-size: 0.7rem !important;
        }
        
        .stack-container {
            width: 70px !important;
            height: 160px !important;
        }
        
        .queue-element {
            width: 25px !important;
            height: 25px !important;
            font-size: 9px !important;
            margin: 0 2px !important;
        }
        
        .linkedlist-node .node-data {
            width: 30px !important;
            height: 30px !important;
            font-size: 9px !important;
        }
        
        h3 {
            font-size: 1rem !important;
        }
        
        .array-element {
            width: 30px !important;
            height: 30px !important;
            font-size: 10px !important;
        }
        
        .sorting-bar, .searching-bar {
            width: 15px !important;
            font-size: 9px !important;
        }
        
        .graph-node > div {
            width: 25px !important;
            height: 25px !important;
            font-size: 9px !important;
        }
        
        .tree-node > div {
            width: 25px !important;
            height: 25px !important;
            font-size: 9px !important;
        }
    }
    
    @media (max-width: 320px) {
        .comparison-container table {
            min-width: 250px !important;
        }
        
        .stack-container {
            width: 60px !important;
            height: 150px !important;
        }
        
        .queue-element {
            width: 22px !important;
            height: 22px !important;
            font-size: 8px !important;
        }
        
        .floating-message {
            font-size: 11px !important;
            padding: 6px 10px !important;
        }
        
        .array-element {
            width: 25px !important;
            height: 25px !important;
            font-size: 9px !important;
        }
        
        .sorting-bar, .searching-bar {
            width: 12px !important;
            font-size: 8px !important;
        }
    }
    
    /* Touch device optimizations */
    @media (hover: none) and (pointer: coarse) {
        .control-btn, .nav-btn, button {
            min-height: 44px !important;
            min-width: 44px !important;
        }
        
        .array-element, .linkedlist-node, .tree-node, .graph-node {
            cursor: pointer !important;
        }
        
        .array-element {
            min-width: 44px !important;
            min-height: 44px !important;
        }
        
        .queue-element {
            min-width: 44px !important;
            min-height: 44px !important;
        }
        
        .linkedlist-node .node-data {
            min-width: 44px !important;
            min-height: 44px !important;
        }
    }
    
    /* Fix for graph nodes centering */
    #graph-visual {
        position: relative !important;
        width: 100% !important;
        height: 200px !important;
        display: flex !important;
        justify-content: center !important;
        align-items: center !important;
    }
    
    .graph-node {
        position: absolute !important;
        transform: translate(-50%, -50%) !important;
        text-align: center !important;
        z-index: 2 !important;
    }
    
    /* Improve readability on small screens */
    @media (max-width: 768px) {
        .explanation-content h4, .explanation-content h5 {
            font-size: 1rem !important;
        }
        
        .explanation-content p {
            font-size: 0.9rem !important;
            line-height: 1.4 !important;
        }
    }
    
    /* Prevent text overflow */
    .word-wrap-break {
        word-wrap: break-word !important;
        overflow-wrap: break-word !important;
        max-width: 100% !important;
    }
    
    /* Smooth transitions for all elements */
    .array-element, .linkedlist-node, .stack-element, .queue-element,
    .tree-node, .graph-node, .hashtable-slot, .sorting-bar, .searching-bar,
    .dp-cell, .greedy-item, .control-btn, .nav-btn {
        transition: all 0.3s ease !important;
    }
    
    /* Improve button visibility on mobile */
    @media (max-width: 480px) {
        .control-btn {
            padding: 8px 10px !important;
            font-size: 12px !important;
            margin: 2px !important;
        }
        
        .nav-btn {
            padding: 10px 8px !important;
            font-size: 12px !important;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// INITIALIZE APP
// ============================================

console.log('DSA Visualizer loaded successfully!');
console.log('All issues fixed:');
console.log('1. DP now shows proper results for Fibonacci, Knapsack, and LCS');
console.log('2. Recursion shows proper results for Factorial, Fibonacci, and Towers of Hanoi');
console.log('3. Graph BFS and DFS animations now properly find path from start to target');
console.log('4. All CSS in JS is now fully responsive for all devices');