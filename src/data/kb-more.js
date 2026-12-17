// Offline tutor knowledge base.
// Each entry: id, subject id (for subject-aware answers), title, trigger keys,
// and a markdown-like body. Code blocks are written as ```lang ... ```.

const C = (lang, src) => ['```' + lang, ...src.split('\n'), '```'];
const K = (id, subject, title, keys, ...lines) => ({ id, subject, title, keys, body: lines.flat().join('\n') });

export const kbMore = [
  // ---------------- Web ----------------
  K('html-basics', 'web', 'HTML document structure and tags', ['html', 'html document', 'html structure', 'html tags', 'html basics', 'structure of html', 'list in html', 'html program', 'heading tags'],
    '### Structure of an HTML document',
    C('html', `<!DOCTYPE html>
<html>
<head>
    <title>My First Page</title>
</head>
<body>
    <h1>Hello BCA</h1>
    <p>This is a paragraph.</p>
    <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
    </ul>
    <a href="https://example.com">Visit site</a>
    <img src="pic.jpg" alt="A sample image">
</body>
</html>`),
    '**Common tags:** `<h1>`–`<h6>` headings, `<p>` paragraph, `<br>` line break, `<hr>` horizontal line, `<ol>` ordered list, `<ul>` unordered list, `<li>` list item, `<a>` link, `<img>` image, `<div>` and `<span>` containers.',
    'Attributes give extra information: `href`, `src`, `alt`, `id`, `class`, `style`.'),

  K('html-form-table', 'web', 'HTML forms and tables', ['html form', 'form in html', 'table in html', 'html table', 'get vs post', 'input types', 'html input', 'registration form', 'html form program', 'form validation'],
    '### HTML form',
    C('html', `<form action="submit.php" method="post">
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>

    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>

    <label for="pass">Password:</label>
    <input type="password" id="pass" name="pass">

    <input type="radio" name="gender" value="M"> Male
    <input type="radio" name="gender" value="F"> Female

    <select name="city">
        <option>Varanasi</option>
        <option>Lucknow</option>
    </select>

    <button type="submit">Register</button>
</form>`),
    '**Input types:** text, password, email, number, radio, checkbox, date, file, submit, reset, hidden.',
    '**Table:** `<table>`, `<tr>` row, `<th>` heading cell, `<td>` data cell. Use `colspan` to merge columns and `rowspan` to merge rows.',
    '**GET vs POST:** GET sends data in the URL and is visible and limited; POST sends data in the request body and is used for sensitive or large data.'),

  K('css-basics', 'web', 'CSS: box model, selectors and layout', ['css', 'css box model', 'box model', 'css selector', 'css syntax', 'inline css', 'flexbox', 'media query', 'responsive', 'css properties', 'external css'],
    '### CSS basics',
    'CSS styles HTML. Three ways to add it: **inline** (`style="color:red"`), **internal** (`<style>` in head) and **external** (`<link rel="stylesheet" href="style.css">`).',
    '**Selectors:** element `p`, class `.note`, id `#header`, and grouping `h1, h2`.',
    C('css', `/* Element + class selector */
p { color: #333; font-size: 16px; }
.box {
    padding: 16px;          /* space inside the border */
    margin: 20px;           /* space outside the border */
    border: 1px solid #000;
    border-radius: 12px;
    background: #f5f5f5;
}

/* Flexbox: place items in a row, centred */
.row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
}

/* Responsive: stack on small screens */
@media (max-width: 600px) {
    .row { flex-direction: column; }
}`),
    '**Box model (inside → outside):** content → padding → border → margin.',
    '**Responsive design** makes a page look good on every screen size. Use relative units (`%`, `rem`), flexible layouts (Flexbox, Grid) and media queries.'),

  K('js-basics', 'web', 'JavaScript basics, DOM and validation', ['javascript', 'js program', 'javascript basics', 'javascript function', 'dom', 'getelementbyid', 'form validation', 'javascript program', 'javascript loop', 'events in javascript', 'document'],
    '### JavaScript basics',
    'JavaScript runs in the browser and makes pages interactive. Use `let` and `const` for variables.',
    C('js', `// Largest of three numbers
let a = 10, b = 25, c = 17;
if (a >= b && a >= c) console.log(a);
else if (b >= c) console.log(b);
else console.log(c);

// Prime check
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}`),
    '**DOM and form validation:**',
    C('html', `<input type="text" id="email">
<button onclick="check()">Submit</button>
<p id="msg"></p>

<script>
function check() {
    let email = document.getElementById("email").value;
    if (email === "") {
        document.getElementById("msg").innerHTML = "Email is required";
    } else {
        document.getElementById("msg").innerHTML = "OK";
    }
}
</script>`),
    '**Events:** `onclick`, `onchange`, `onsubmit`, `onmouseover`, `onkeyup`. Add them as attributes or with `addEventListener`.'),

  // ---------------- VB.Net ----------------
  K('vb-basics', 'vbnet', 'VB.Net basics and CLR', ['vb.net', 'vbnet', 'visual basic', 'vb program', 'vb.net program', 'clr', '.net framework', 'vb.net features', 'vb.net loop', 'vb.net array'],
    '### VB.Net basics',
    'VB.Net is an object-oriented language that runs on the .NET Framework. The **CLR** (Common Language Runtime) runs the compiled code and manages memory.',
    C('vb', `Module Program
    Sub Main()
        Dim n, i As Integer
        Dim fact As Long = 1
        Console.Write("Enter a number: ")
        n = Console.ReadLine()
        For i = 1 To n
            fact = fact * i
        Next
        Console.WriteLine("Factorial = " & fact)
    End Sub
End Module`),
    '**Data types:** Integer, Long, Single, Double, String, Boolean, Char, Date, Object.',
    '**Decision:** `If ... Then ... ElseIf ... Else ... End If`, `Select Case`.',
    '**Loops:** `For i = 1 To 10 ... Next`, `For Each x In arr ... Next`, `While cond ... End While`, `Do ... Loop While cond`.',
    '**Procedures:** `Sub` does a job and returns nothing. `Function` returns a value with `Return`. `ByVal` passes a copy, `ByRef` passes the address.'),

  K('vb-controls', 'vbnet', 'Windows Forms controls and events', ['vb.net controls', 'windows form', 'textbox', 'button in vb', 'vb.net form', 'vb controls', 'listbox', 'combobox', 'vb.net event', 'form controls'],
    '### Windows Forms controls',
    'A Windows Forms application is built by dragging controls onto a Form and writing code for their events.',
    '**Common controls and properties:**',
    '- `Label` — shows text. Properties: `Text`, `Font`, `ForeColor`.',
    '- `TextBox` — takes input. Use `.Text` to read it.',
    '- `Button` — runs code on the `Click` event.',
    '- `ListBox` / `ComboBox` — show a list of items (`Items.Add`).',
    '- `CheckBox`, `RadioButton` — select options (`Checked`).',
    '- `Timer` — runs code at fixed intervals (`Interval`, `Tick`).',
    C('vb', `Private Sub btnLogin_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnLogin.Click
    If txtUser.Text = "admin" And txtPass.Text = "1234" Then
        MessageBox.Show("Login successful")
        frmMain.Show()
        Me.Hide()
    Else
        MessageBox.Show("Invalid username or password")
    End If
End Sub`),
    '**Important Form events:** `Load`, `Click`, `KeyPress`, `FormClosing`. Each control has a `Name` and a `Text` property.'),

  K('vb-database', 'vbnet', 'ADO.NET and SQL Server in VB.Net', ['vb.net database', 'ado.net', 'vb.net sql server', 'sqldataadapter', 'vb.net connection', 'database in vb.net', 'vb.net adonet', 'sqlclient'],
    '### ADO.NET with SQL Server',
    'Import `System.Data.SqlClient`. Steps to show data in a DataGridView:',
    '1. Create a `SqlConnection` with the connection string.',
    '2. Open the connection.',
    '3. Create a `SqlDataAdapter` with a `SELECT` query.',
    '4. Fill a `DataSet` or `DataTable`.',
    '5. Bind it to the grid.',
    C('vb', `Imports System.Data.SqlClient

Private Sub btnLoad_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnLoad.Click
    Dim con As New SqlConnection("Data Source=.;Initial Catalog=BCA;Integrated Security=True")
    Dim da As New SqlDataAdapter("SELECT * FROM Student", con)
    Dim ds As New DataSet()
    da.Fill(ds, "Student")
    DataGridView1.DataSource = ds.Tables("Student")
End Sub`),
    '**ADO.NET objects:** Connection, Command, DataReader (fast forward-only read), DataAdapter (fills a DataSet), DataSet (in-memory tables).',
    'For insert: `Dim cmd As New SqlCommand("INSERT INTO Student VALUES(1, \'Aman\')", con)` then `cmd.ExecuteNonQuery()`.'),

  // ---------------- OS ----------------
  K('os-process', 'os', 'Processes and CPU scheduling', ['process', 'process states', 'scheduling', 'fcfs', 'sjf', 'round robin', 'cpu scheduling', 'process vs program', 'gantt chart', 'operating system', 'functions of operating system', 'types of operating system'],
    '### Process and process states',
    'A **process** is a program in execution. A program is passive code; a process is active and has a state.',
    '**States:** New → Ready → Running → Waiting → Terminated.',
    'The **PCB (Process Control Block)** stores process ID, state, program counter, registers, memory limits and open files.',
    '### CPU scheduling',
    '- **FCFS:** first come, first served. Simple, but a long process at the front causes the **convoy effect**.',
    '- **SJF:** shortest job first. Gives the minimum average waiting time, but needs burst times in advance and can starve long jobs.',
    '- **Round Robin:** each process gets a fixed time quantum. Good for time-sharing.',
    '**Formulas:** `Turnaround time = Completion time − Arrival time`. `Waiting time = Turnaround time − Burst time`.',
    '**SJF example:** bursts 6, 8, 2, 4 (all arrive at 0). Order: P3(2), P4(4), P1(6), P2(8). Completion: 2, 6, 12, 20. Waiting: 0, 2, 6, 12 → average = 20/4 = 5.',
    '**Functions of an OS:** process management, memory management, file management, device management, security, user interface.'),

  K('os-deadlock', 'os', 'Deadlock and the Banker\'s algorithm', ['deadlock', 'banker', 'deadlock conditions', 'deadlock avoidance', 'deadlock prevention', 'safe state'],
    '### Deadlock',
    'A deadlock is a state where a group of processes wait for each other for resources, so none can continue.',
    '**Four necessary conditions:**',
    '1. **Mutual exclusion** — a resource is held by only one process at a time.',
    '2. **Hold and wait** — a process holds one resource and waits for another.',
    '3. **No preemption** — a resource cannot be taken away by force.',
    '4. **Circular wait** — a closed chain of processes each waiting for a resource held by the next.',
    '**Handling:**',
    '- Prevention: break one of the four conditions.',
    '- Avoidance: use the **Banker\'s algorithm**, which grants a request only if the system stays in a **safe state**.',
    '- Detection and recovery: find the cycle, then kill a process or preempt a resource.'),

  K('os-memory-linux', 'os', 'Memory management and Linux commands', ['paging', 'segmentation', 'virtual memory', 'demand paging', 'memory management', 'linux', 'linux commands', 'chmod', 'ls', 'mkdir', 'linux command', 'windows', 'paging vs segmentation'],
    '### Paging vs segmentation',
    '- **Paging:** logical memory is split into fixed-size **pages**, physical memory into **frames** of the same size. No external fragmentation, but it has internal fragmentation.',
    '- **Segmentation:** memory is split into variable-size **segments** by logical units (code, stack, data). It can cause external fragmentation.',
    '- **Virtual memory:** allows a process larger than physical memory to run. Only the needed pages stay in RAM; the rest are on disk (swap). **Demand paging** loads a page only when it is needed.',
    '### Linux commands',
    '- `ls` list files, `cd` change directory, `pwd` print working directory, `mkdir` make directory, `rmdir` remove empty directory, `rm` remove file, `cp` copy, `mv` move or rename, `cat` show file, `touch` create empty file, `chmod` change permissions, `grep` search text, `whoami` current user, `ps` running processes, `man` manual.',
    'Example: `chmod 755 script.sh` gives the owner read, write and execute; others read and execute.',
    '**Windows basics:** desktop, File Explorer, Control Panel, Task Manager, Recycle Bin, Device Manager.'),

  // ---------------- Data Structures ----------------
  K('ds-stack-queue', 'ds', 'Stack, queue and their C programs', ['stack', 'queue', 'circular queue', 'push', 'pop', 'lifo', 'fifo', 'stack program in c', 'infix', 'postfix', 'data structure', 'linear data structure', 'deque'],
    '### Stack and queue',
    '- **Stack:** LIFO (Last In First Out). Operations: `push`, `pop`, `peek`, `isEmpty`. Used in recursion, undo, expression evaluation and backtracking.',
    '- **Queue:** FIFO (First In First Out). Operations: `enqueue`, `dequeue`, `front`, `rear`. Used in scheduling, buffers and BFS.',
    '- **Circular queue:** rear wraps to 0 when full: `rear = (rear + 1) % size`.',
    C('c', `#define MAX 5
int stack[MAX], top = -1;

void push(int x) {
    if (top == MAX - 1) { printf("Overflow\\n"); return; }
    stack[++top] = x;
}

int pop() {
    if (top == -1) { printf("Underflow\\n"); return -1; }
    return stack[top--];
}`),
    '**Infix to postfix:** A + B * C → A B C * +. Operators are pushed on a stack; higher precedence operators are popped only after lower ones.',
    '**Queue using array:** `front = 0, rear = -1`; enqueue at `++rear`, dequeue from `front++`.'),

  K('ds-linked-list', 'ds', 'Linked lists and their C program', ['linked list', 'singly linked list', 'doubly linked list', 'node', 'linked list program', 'circular linked list', 'insert node'],
    '### Linked list',
    'A linked list is a chain of nodes. Each node has **data** and a **next pointer**. The last node points to `NULL`.',
    '- **Singly linked list:** one next pointer.',
    '- **Doubly linked list:** next and previous pointers — can be traversed both ways.',
    '- **Circular linked list:** the last node points back to the first.',
    '**Insertion at the end (C):**',
    C('c', `struct Node {
    int data;
    struct Node *next;
};

struct Node* insertEnd(struct Node *head, int value) {
    struct Node *n = (struct Node*)malloc(sizeof(struct Node));
    n->data = value;
    n->next = NULL;
    if (head == NULL) return n;
    struct Node *p = head;
    while (p->next != NULL)
        p = p->next;
    p->next = n;
    return head;
}`),
    '**Array vs linked list:** arrays give fast random access and fixed size; linked lists give easy insertion and deletion and grow dynamically, but need extra memory for pointers and have no random access.'),

  K('ds-tree-graph', 'ds', 'Trees, traversals and graphs', ['tree', 'binary tree', 'bst', 'binary search tree', 'traversal', 'inorder', 'preorder', 'postorder', 'heap', 'graph', 'bfs', 'dfs', 'adjacency', 'spanning tree', 'leaf node'],
    '### Trees',
    '- A **binary tree** has at most two children per node.',
    '- A **BST** keeps smaller values on the left and larger values on the right. Inorder traversal gives sorted order.',
    '- **Leaf node:** no children. **Height:** number of edges on the longest path from root to leaf.',
    '**Traversals:**',
    '- Preorder: Root → Left → Right',
    '- Inorder: Left → Root → Right',
    '- Postorder: Left → Right → Root',
    '**Example on a BST with root 10, left 5 and right 15:** preorder 10 5 15, inorder 5 10 15, postorder 5 15 10.',
    '### Graphs',
    '- **Adjacency matrix:** a 2D array of size V × V. Simple, takes O(V²) space.',
    '- **Adjacency list:** an array of lists. Saves space for sparse graphs.',
    '- **BFS** uses a queue and visits level by level. **DFS** uses a stack (or recursion) and goes deep first.',
    '- **Spanning tree:** a subgraph that connects all vertices with no cycle, with V − 1 edges.'),

  K('ds-sort-search', 'ds', 'Sorting, searching and complexity', ['bubble sort', 'binary search', 'linear search', 'sorting', 'quick sort', 'merge sort', 'selection sort', 'insertion sort', 'complexity', 'big o', 'hashing', 'time complexity', 'searching'],
    '### Searching',
    '- **Linear search:** check each element one by one. O(n). Works on any array.',
    '- **Binary search:** on a sorted array, compare with the middle and discard half. O(log n).',
    C('c', `int binarySearch(int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`),
    '### Sorting',
    '- **Bubble sort:** repeatedly swap adjacent elements if they are out of order. O(n²). After pass k, the largest k elements are at the end.',
    '- **Selection sort:** pick the smallest and place it at the front each time. O(n²).',
    '- **Insertion sort:** insert each element into its place in the sorted part. O(n²).',
    '- **Quick sort:** partition around a pivot, then sort both parts. Average O(n log n), worst O(n²).',
    '- **Merge sort:** divide the array, sort halves, merge. O(n log n) always, needs extra space.',
    '**Hashing:** a hash function maps a key to an index. A **collision** happens when two keys get the same index; handle it with chaining or open addressing.'),

  // ---------------- DCO ----------------
  K('dco-number', 'dco', 'Number systems and conversions', ['number system', 'binary to decimal', 'decimal to binary', '2s complement', 'twos complement', 'gray code', 'bcd', 'hexadecimal', 'convert binary', 'octal', 'number systems'],
    '### Number systems',
    '- **Decimal:** base 10, digits 0–9. **Binary:** base 2. **Octal:** base 8. **Hexadecimal:** base 16 (0–9, A–F).',
    '**Decimal to binary:** divide by 2 repeatedly and read the remainders from bottom to top. Example: 25 → 11001.',
    '**Binary to decimal:** multiply each bit by 2 raised to its position. 11001 = 16 + 8 + 1 = 25.',
    '**Hexadecimal to decimal:** (2D)₁₆ = 2 × 16 + 13 = 45.',
    '**2\'s complement:** flip all bits (1\'s complement) and add 1. For 1010: 0101 + 1 = 0110.',
    '**Binary subtraction with 2\'s complement:** 1101 − 0110 = 13 − 6. 2\'s complement of 0110 is 1010. 1101 + 1010 = (1)0111 → 0111 = 7.',
    '**Codes:** BCD uses 4 bits per decimal digit. Gray code changes only one bit between adjacent values. ASCII uses 7 bits for characters.'),

  K('dco-gates', 'dco', 'Logic gates, Boolean algebra and adders', ['logic gate', 'logic gates', 'boolean', 'de morgan', 'universal gate', 'k-map', 'kmap', 'half adder', 'full adder', 'multiplexer', 'demultiplexer', 'and gate', 'or gate', 'xor', 'nand', 'boolean algebra', 'encoder', 'decoder'],
    '### Logic gates',
    '- **AND:** output 1 only when all inputs are 1.',
    '- **OR:** output 1 when at least one input is 1.',
    '- **NOT:** inverts the input.',
    '- **NAND** and **NOR:** inverted AND and OR. Both are **universal gates** because any gate can be built from them.',
    '- **XOR:** output 1 when inputs are different.',
    '**De Morgan\'s theorems:** (A + B)′ = A′ · B′ and (A · B)′ = A′ + B′.',
    '**K-map:** a grid that groups adjacent 1s in powers of 2 to simplify an expression. Example: F(A,B,C) = Σm(1,3,5,7) = C (since all odd minterms have C = 1).',
    '**Half adder:** Sum = A ⊕ B, Carry = A · B. **Full adder:** Sum = A ⊕ B ⊕ Cin, Carry = AB + Cin(A ⊕ B). A full adder can be built from two half adders and an OR gate.',
    '**Multiplexer:** selects 1 of 2ⁿ inputs using n select lines (4-to-1 MUX has 2 select lines). **Demultiplexer** does the reverse. **Decoder** converts binary code to one active output line.'),

  K('dco-flip-arch', 'dco', 'Flip-flops, CPU organisation, memory and addressing', ['flip-flop', 'flip flop', 'jk flip flop', 'counter', 'register', 'latch', 'sequential circuit', 'von neumann', 'cpu', 'instruction cycle', 'addressing mode', 'memory hierarchy', 'cache', 'dma', 'computer organization', 'architecture', 'program counter', 'instruction format'],
    '### Flip-flops',
    'A flip-flop is a 1-bit memory storage element.',
    '- **SR:** Set and Reset. S = 1, R = 0 sets Q = 1. S = 1, R = 1 is invalid.',
    '- **JK:** J = K = 1 toggles the output (no invalid state).',
    '- **D:** Q takes the value of D (delay). **T:** toggles when T = 1.',
    'A **latch** is level-triggered; a flip-flop is edge-triggered. Flip-flops build **registers** (store bits) and **counters** (count pulses). A mod-N counter needs n flip-flops where 2ⁿ ≥ N.',
    '### Computer organisation',
    '**Von Neumann architecture:** input unit, output unit, memory unit (stores data and instructions), ALU, control unit and CPU registers. Instructions and data share the same memory.',
    '**Instruction cycle:** fetch → decode → execute. The **Program Counter (PC)** holds the address of the next instruction; the **Instruction Register (IR)** holds the current instruction; the **Accumulator** holds intermediate results.',
    '**Addressing modes:** immediate, direct, indirect, register, register indirect, indexed, relative, implied.',
    '**Memory hierarchy (fast and small → slow and large):** registers → cache → main memory (RAM) → secondary storage. Cache reduces the speed gap between CPU and RAM.',
    '**I/O techniques:** programmed I/O, interrupt-driven I/O and **DMA** (Direct Memory Access), where a controller moves data without CPU help.'),

  // ---------------- SAD ----------------
  K('sad-sdlc', 'sad', 'SDLC and software process models', ['sdlc', 'software development life cycle', 'waterfall', 'spiral', 'prototyping', 'software process model', 'software engineering', 'software crisis', 'sad', 'system analyst', 'software requirement', 'cocomo', 'function point', 'gantt', 'software testing', 'types of software model'],
    '### SDLC phases',
    '1. **Feasibility study / requirement analysis:** find what the user needs. Techniques: interviews, questionnaires, observation, record review. Output: **SRS** (Software Requirement Specification).',
    '2. **Design:** system design, DFD, ER diagram, database and interface design.',
    '3. **Coding:** programmers write the code.',
    '4. **Testing:** unit, integration, system and acceptance testing.',
    '5. **Deployment and maintenance:** install and fix bugs or add features.',
    '### Models',
    '- **Waterfall:** phases run one after another, no going back. Simple, good for fixed requirements, but changes are costly.',
    '- **Prototyping:** build a working mock-up, get feedback, refine. Good when requirements are unclear.',
    '- **Spiral:** repeated cycles of planning, risk analysis, engineering and evaluation. Good for large, risky projects.',
    '- **Incremental / RAD:** build the system in parts or very fast with user tools.',
    '### Testing',
    '- **Black-box:** test inputs and outputs without seeing the code (also called functional testing).',
    '- **White-box:** test internal logic and paths with code knowledge (structural testing).',
    '- **Alpha:** testing at the developer\'s site by internal staff or selected users. **Beta:** testing by real users at their own site.',
    '### Estimation',
    '**COCOMO (organic):** Effort = 2.4 × (KLOC)^1.05 person-months. Example: KLOC = 12 → 2.4 × 12^1.05 ≈ 2.4 × 13.59 ≈ 32.6 person-months.',
    '**DFD symbols:** rectangle = external entity, circle = process, open rectangle = data store, arrow = data flow. A **context diagram** (level 0) has one process.'),
  // ---------------- Office ----------------
  K('office-ms', 'office', 'MS Office: Word, Excel, PowerPoint, Access', ['mail merge', 'ms word', 'excel', 'ms excel', 'sum formula', 'vlookup', 'if function', 'powerpoint', 'ppt', 'ms office', 'shortcut keys', 'worksheet', 'workbook', 'ms access', 'office automation', 'ms powerpoint', 'excel formula'],
    '### MS Office quick notes',
    '**MS Word:**',
    '- **Mail Merge:** sends one letter to many people. Steps: Mailings → Start Mail Merge → choose document type → Select Recipients (Excel list) → Insert Merge Field → Finish & Merge.',
    '- Shortcuts: Ctrl+S save, Ctrl+C copy, Ctrl+V paste, Ctrl+X cut, Ctrl+Z undo, Ctrl+Y redo, Ctrl+P print, Ctrl+B bold.',
    '**MS Excel:**',
    '- A **workbook** contains **worksheets**. A worksheet has columns (A, B, …) and rows (1, 2, …); a cell is the intersection. A group of cells is a **range**.',
    '- Formulas start with `=`. Examples: `=SUM(B2:B6)`, `=AVERAGE(B2:B6)`, `=COUNT(B2:B6)`, `=MAX(B2:B6)`, `=IF(B2>=33,"Pass","Fail")`.',
    '- Relative reference `A1` changes when copied; absolute reference `$A$1` does not. `VLOOKUP` searches the first column of a table and returns a value from another column.',
    '**MS PowerPoint:**',
    '- **Slide Master** controls the design of all slides. **Transitions** are effects between slides; **animations** are effects on objects inside a slide.',
    '- F5 starts the slide show from the first slide; Shift+F5 from the current slide; Esc ends it.',
    '**MS Access objects:** table (stores data), query (asks questions about data), form (data entry screen), report (printed output).'),

  // ---------------- Computer Fundamentals ----------------
  K('cf-basics', 'cf', 'Computer fundamentals', ['computer', 'generations of computer', 'generation of computer', 'input device', 'output device', 'ram', 'rom', 'cache', 'hardware', 'software', 'computer fundamentals', 'block diagram', 'characteristics of computer', 'number system in computer', 'computer vs human', 'super computer'],
    '### Computer fundamentals',
    'A computer is an electronic device that takes **input**, processes it, stores it and gives **output** (IPO cycle).',
    '**Block diagram units:** input unit → CPU (ALU + Control Unit + registers) → output unit, with memory attached to the CPU.',
    '**Characteristics:** speed, accuracy, diligence (no tiredness), versatility, storage capacity, automation; no intelligence of its own (GIGO: garbage in, garbage out).',
    '**Generations:** 1st — vacuum tubes (ENIAC); 2nd — transistors; 3rd — integrated circuits; 4th — microprocessors (VLSI); 5th — artificial intelligence and ULSI.',
    '**Memory:** RAM is volatile and temporary. ROM is non-volatile and stores startup instructions (BIOS). Cache is the fastest memory, between CPU and RAM. 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB.',
    '**Software:** system software (OS, language translators, utilities) and application software (Word, Tally, browsers). A compiler translates the whole program at once; an interpreter translates line by line; an assembler translates assembly language.',
    '**Input devices:** keyboard, mouse, scanner, joystick, light pen, MICR, OCR, OMR, barcode reader. **Output devices:** monitor, printer (impact and non-impact), plotter, speaker, projector.'),

  // ---------------- Networks ----------------
  K('cn-osi', 'cn', 'Networking: OSI model, TCP/IP, devices and topologies', ['osi', 'osi model', 'tcp/ip', 'tcp', 'udp', 'ip address', 'subnet', 'dns', 'http', 'router', 'topology', 'topologies', 'lan', 'wan', 'network', 'hub', 'switch', 'computer network', 'transmission media', 'network device', 'osi layers', 'ip classes'],
    '### OSI model (7 layers)',
    '1. **Physical:** cables, signals, bits.',
    '2. **Data Link:** frames, MAC address, error control.',
    '3. **Network:** logical addressing (IP) and routing.',
    '4. **Transport:** end-to-end delivery, TCP (reliable, connection-oriented) and UDP (fast, connectionless).',
    '5. **Session:** starts, manages and ends sessions.',
    '6. **Presentation:** translation, encryption, compression.',
    '7. **Application:** services for users — HTTP, FTP, SMTP, DNS.',
    '**TCP/IP model:** Application, Transport, Internet, Network Access.',
    '### Devices',
    '- **Hub:** repeats signals to all ports (layer 1). **Switch:** forwards frames by MAC address (layer 2). **Router:** connects networks and chooses paths by IP (layer 3). **Bridge:** joins two LAN segments. **Repeater:** strengthens signals. **Gateway:** connects different protocols.',
    '### Topologies',
    '- **Bus:** one backbone cable, cheap, a cable fault stops the network.',
    '- **Star:** all nodes connect to a central switch, easy to manage, hub is a single point of failure.',
    '- **Ring:** nodes in a loop, data travels in one direction.',
    '- **Mesh:** every node links to every other, very reliable, costly.',
    '### IP addressing',
    '- Class A: 1–126, mask 255.0.0.0. Class B: 128–191, mask 255.255.0.0. Class C: 192–223, mask 255.255.255.0.',
    '- **Subnetting example:** 192.168.10.130 / 255.255.255.192. Block size = 256 − 192 = 64. Ranges: .0–.63, .64–.127, .128–.191. So network = 192.168.10.128 and broadcast = 192.168.10.191.',
    '- **DNS** changes domain names to IP addresses. **HTTP** (port 80) and **HTTPS** (443) serve web pages. **SMTP** sends mail; **POP3** and **IMAP** receive mail. **FTP** transfers files.'),

  // ---------------- AI ----------------
  K('ai-basics', 'ai', 'Artificial Intelligence basics', ['artificial intelligence', 'ai', 'turing test', 'expert system', 'machine learning', 'supervised', 'unsupervised', 'reinforcement', 'nlp', 'bfs', 'dfs', 'heuristic', 'a* search', 'intelligent agent', 'neural network', 'ai applications', 'depth first search', 'breadth first search', 'water jug'],
    '### Artificial Intelligence',
    'AI is the branch of computer science that builds machines able to perform tasks that need human intelligence: learning, reasoning, problem solving, language understanding and perception.',
    '**Turing test (Alan Turing, 1950):** a human judge chats with a machine and a human by text. If the judge cannot tell them apart, the machine passes. It tests behaviour, not real understanding.',
    '**Intelligent agents:** perceive the environment through sensors and act through actuators. Types: simple reflex, model-based reflex, goal-based, utility-based and learning agents.',
    '**Search:**',
    '- **BFS:** queue, explores level by level, complete and optimal for unit cost, high memory.',
    '- **DFS:** stack or recursion, goes deep first, low memory, may get stuck in deep paths.',
    '- **Heuristic:** a rule of thumb estimate of the distance to the goal. **A\*** uses f(n) = g(n) + h(n) and is optimal with an admissible heuristic.',
    '**Knowledge and expert systems:** an expert system has a **knowledge base** (facts and rules) and an **inference engine** (forward chaining: data → conclusion; backward chaining: goal → needed facts).',
    '**Machine learning:**',
    '- **Supervised:** labelled data (spam filtering, marks prediction).',
    '- **Unsupervised:** unlabelled data, find patterns (customer groups, clustering).',
    '- **Reinforcement:** an agent learns from rewards and penalties (game playing, robots).',
    '**NLP** helps computers understand and generate human language (translation, chatbots, voice assistants). **Applications of AI:** healthcare diagnosis, agriculture, education, self-driving cars, fraud detection.'),

  // ---------------- Multimedia ----------------
  K('mm-basics', 'multimedia', 'Multimedia basics', ['multimedia', 'bitmap', 'vector', 'sampling rate', 'compression', 'lossy', 'lossless', 'animation', 'gif', 'mp3', 'cmyk', 'rgb', 'audio', 'video', 'multimedia elements', 'authoring tool'],
    '### Multimedia',
    'Multimedia is the combination of **text, graphics, audio, video and animation** in one interactive presentation.',
    '**Applications:** education (e-learning), advertising, entertainment, medicine, business presentations, simulations and training.',
    '**Bitmap vs vector:** bitmap (raster) images are made of pixels and lose quality when enlarged (JPEG, PNG, GIF). Vector images are made of mathematical shapes and scale cleanly (SVG, AI).',
    '**Color models:** RGB is additive and used on screens. CMYK (Cyan, Magenta, Yellow, Key/Black) is subtractive and used for printing.',
    '**Audio:** digitization takes samples at a **sampling rate** (samples per second) with a **bit depth** (bits per sample). CD quality is 44.1 kHz, 16-bit. Formats: WAV (uncompressed), MP3 (compressed), MIDI (instructions, not sound).',
    '**Video:** frames shown per second (**frame rate**, 24–30 fps for smooth motion). Formats: AVI, MP4, MPEG.',
    '**Compression:**',
    '- **Lossless:** the original is restored exactly (ZIP, PNG, GIF).',
    '- **Lossy:** some data is thrown away for much smaller files (JPEG, MP3, MPEG).',
    '**Animation types:** cel animation, frame-by-frame, 2D, 3D. Tools: Adobe Animate, Blender. **Authoring tools** combine media into interactive titles (Adobe Animate, Authorware, Director, Flash).'),
];
