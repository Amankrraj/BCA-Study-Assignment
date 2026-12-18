import { Q } from './helpers.js';

// Extra quiz questions for each subject. They join the subject's own quiz
// bank, so every attempt can pick a fresh shuffled set from more questions.
export const EXTRA_QUIZ = {
  cf: [
    Q('Which number system uses digits 0 to 7?', ['Binary', 'Octal', 'Decimal', 'Hexadecimal'], 1, 'Octal is base 8 and uses only digits 0 to 7.'),
    Q('What does GUI stand for?', ['General User Input', 'Graphical User Interface', 'Graphic Utility Interface', 'Guided User Interaction'], 1, 'GUI means Graphical User Interface, which uses windows, icons and a mouse.'),
    Q('Which is the smallest unit of data in a computer?', ['Byte', 'Bit', 'Nibble', 'Kilobyte'], 1, 'A bit is one binary digit (0 or 1). Eight bits make one byte.'),
    Q('Which of these is a secondary storage device?', ['RAM', 'SSD', 'Cache', 'Register'], 1, 'SSD keeps data without power. RAM, cache and registers are primary memory.'),
    Q('What is the full form of ASCII?', ['American Standard Code for Information Interchange', 'Advanced Standard Code for Internet', 'American System for Computer Input Control', 'Applied Standard Code for Information'], 0, 'ASCII is a code that gives a number to letters, digits and symbols.'),
    Q('Which device is used to take a hard copy of a document?', ['Monitor', 'Printer', 'Scanner', 'Speaker'], 1, 'A printer gives a paper copy (hard copy) of a document.'),
    Q('Which device reads marks on an exam answer sheet?', ['OMR', 'MICR', 'Plotter', 'Joystick'], 0, 'OMR means Optical Mark Recognition. It detects pencil marks on answer sheets.'),
  ],

  office: [
    Q('Which Excel function finds the largest number in a range?', ['MIN()', 'MAX()', 'AVERAGE()', 'COUNT()'], 1, 'MAX returns the largest value, for example =MAX(A1:A10).'),
    Q('What is the default file extension of a PowerPoint presentation?', ['.docx', '.xlsx', '.pptx', '.mdb'], 2, '.pptx is the PowerPoint format in Office 2016 and later.'),
    Q('Which feature of MS Word checks spelling and grammar?', ['Mail Merge', 'Spelling & Grammar', 'Track Changes', 'Word Art'], 1, 'The Spelling & Grammar tool (F7) finds spelling and grammar mistakes.'),
    Q('Which key combination selects all text in a document?', ['Ctrl+A', 'Ctrl+S', 'Ctrl+C', 'Ctrl+V'], 0, 'Ctrl+A selects everything in the current document or window.'),
    Q('In MS Access, which object stores the actual data?', ['Form', 'Report', 'Table', 'Query'], 2, 'A table stores rows of data. Forms, queries and reports are built on tables.'),
    Q('Which chart type is best to show parts of a whole?', ['Pie chart', 'Line chart', 'Scatter chart', 'Radar chart'], 0, 'A pie chart shows each part as a slice of one whole circle.'),
    Q('What does the COUNTIF function do?', ['Counts all cells', 'Counts cells that meet a condition', 'Adds cells that meet a condition', 'Finds the largest value'], 1, 'COUNTIF counts cells that match a given condition, for example =COUNTIF(A1:A10,">50").'),
  ],

  web: [
    Q('Which HTML tag creates a hyperlink?', ['<link>', '<a>', '<href>', '<url>'], 1, 'The <a> tag with the href attribute creates a link, for example <a href="page.html">Open</a>.'),
    Q('Which CSS property makes text bold?', ['font-style', 'font-weight', 'text-bold', 'weight'], 1, 'font-weight: bold (or 700) makes text bold.'),
    Q('Which HTML attribute holds the address of a link?', ['src', 'href', 'link', 'url'], 1, 'href holds the URL of the page the link opens.'),
    Q('Which JavaScript operator checks both value and type for equality?', ['==', '=', '===', '!='], 2, '=== is strict equality. It returns true only when value and type are the same.'),
    Q('Which CSS property changes the background color of an element?', ['bgcolor', 'background-color', 'color', 'fill'], 1, 'background-color sets the background, for example background-color: #eee;'),
    Q('Which HTML tag is used to insert an image?', ['<image>', '<img>', '<pic>', '<figure>'], 1, '<img src="..." alt="..."> inserts an image into the page.'),
    Q('Which JavaScript function shows a pop-up box with an OK button?', ['prompt()', 'alert()', 'console.log()', 'confirm()'], 1, 'alert("message") shows a small message box with an OK button.'),
  ],

  cprog: [
    Q('Which keyword sends a value back from a function in C?', ['break', 'return', 'exit', 'give'], 1, 'return ends the function and sends a value to the caller.'),
    Q('Which statement skips the rest of the loop body and starts the next iteration?', ['break', 'continue', 'return', 'goto'], 1, 'continue jumps to the next loop condition check, skipping the lines below it.'),
    Q('What is the default value of an uninitialized global variable in C?', ['0', '1', 'Garbage value', '-1'], 0, 'Global and static variables are set to 0 before the program starts.'),
    Q('Which function finds the length of a string in C?', ['length()', 'strlen()', 'size()', 'strsize()'], 1, 'strlen() from <string.h> returns the number of characters, not counting the null character.'),
    Q('Which operator gives the address of a variable in C?', ['*', '&', '#', '->'], 1, '& is the address-of operator, for example &x gives the address of x.'),
    Q('Which file mode opens a file for writing in C?', ['"r"', '"w"', '"a"', '"x"'], 1, '"w" opens a file for writing. It creates the file or clears its old contents.'),
    Q('What is the output of printf("%c", \'A\' + 1);?', ['A', 'B', '65', 'Error'], 1, 'Character codes are consecutive, so \'A\' + 1 is \'B\'.'),
  ],

  os: [
    Q('Which scheduling algorithm runs the process with the shortest burst time first?', ['FCFS', 'SJF', 'Round Robin', 'LIFO'], 1, 'Shortest Job First picks the process with the smallest CPU burst time.'),
    Q('Which Linux command lists files and directories?', ['ls', 'cd', 'pwd', 'rm'], 0, 'ls lists the contents of the current or given directory.'),
    Q('Which of these is NOT a process state?', ['Running', 'Ready', 'Waiting', 'Compiling'], 3, 'The main process states are new, ready, running, waiting and terminated. Compiling is not a process state.'),
    Q('Thrashing in an operating system is caused by:', ['Too much paging activity', 'Too many users', 'A full hard disk', 'Too many files'], 0, 'Thrashing happens when the system spends more time swapping pages in and out than running processes.'),
    Q('Which Linux command removes a file?', ['rm', 'del', 'erase', 'remove'], 0, 'rm filename deletes a file.'),
    Q('What is the full form of PCB in process management?', ['Process Control Block', 'Program Code Base', 'Primary Cache Block', 'Process Call Buffer'], 0, 'The PCB stores all information about a process, such as its state, registers and priority.'),
    Q('Which disk scheduling algorithm moves the head in one direction and serves requests on the way?', ['FCFS', 'SSTF', 'SCAN', 'LIFO'], 2, 'SCAN works like a lift: it moves in one direction, serves requests, and then reverses.'),
  ],

  sad: [
    Q('The Incremental model builds software:', ['All at once at the end', 'In small usable parts one after another', 'Only as a paper design', 'Without any testing'], 1, 'The Incremental model builds the software in small usable parts, one after another.'),
    Q('Who carries out the feasibility study and gathers requirements?', ['System analyst', 'Programmer', 'Network engineer', 'Customer'], 0, 'The system analyst studies the problem, collects requirements and prepares the design.'),
    Q('Which of these is NOT a phase of the SDLC?', ['Requirement analysis', 'Design', 'Testing', 'Compilation'], 3, 'Compilation is a coding step, not an SDLC phase.'),
    Q('The prototyping model is best when:', ['Requirements are clear and fixed', 'Requirements are unclear or change often', 'The project is very small only', 'No users are available'], 1, 'A prototype lets users see a working model early and give feedback on unclear requirements.'),
    Q('A decision table has two main parts:', ['Conditions and actions', 'Inputs and outputs', 'Front end and back end', 'Modules and tests'], 0, 'The upper part lists conditions and the lower part lists the actions for each condition set.'),
    Q('Which diagram shows the interaction between a user and the system?', ['Use-case diagram', 'Bar chart', 'Gantt chart', 'Flowchart of a loop'], 0, 'A use-case diagram shows actors (users) and the functions they use.'),
    Q('What does LOC stand for in software estimation?', ['Lines of Code', 'Level of Complexity', 'Limit of Control', 'List of Components'], 0, 'LOC means Lines of Code, a simple way to measure program size.'),
  ],

  'sub1-y1': [
    Q('Which of these is an input device?', ['Monitor', 'Printer', 'Keyboard', 'Speaker'], 2, 'A keyboard sends data into the computer, so it is an input device.'),
    Q('What does e-mail stand for?', ['Easy mail', 'Electronic mail', 'Express mail', 'External mail'], 1, 'E-mail means electronic mail: a message sent over a network.'),
    Q('Which of these is an Indian e-commerce website?', ['Flipkart', 'MS Paint', 'Windows', 'Chrome'], 0, 'Flipkart is an online shopping site. It is an example of B2C e-commerce.'),
    Q('What does "download" mean?', ['Copying a file from the internet to your computer', 'Sending a file from your computer to a website', 'Deleting a file', 'Printing a file'], 0, 'Download moves a file from a server on the internet to your device.'),
    Q('Which of these is a cyber crime?', ['Hacking', 'Typing a letter', 'Browsing a website', 'Saving a photo'], 0, 'Hacking is the illegal access to a computer or data.'),
    Q('Which of these is an operating system?', ['Windows', 'Google', 'Excel', 'Gmail'], 0, 'Windows is an operating system. Google and Gmail are internet services and Excel is an application.'),
    Q('Which of these is a search engine?', ['Google', 'Chrome', 'Outlook', 'Photoshop'], 0, 'Google finds web pages. Chrome is a browser used to open them.'),
  ],

  'sub2-y1': [
    Q('What does "BCC" mean in an email?', ['Blind Carbon Copy', 'Basic Client Copy', 'Business Copy Code', 'Backup Copy'], 0, 'BCC sends a hidden copy to recipients whose addresses are not shown to others.'),
    Q('A written record of what was said and decided in a meeting is called:', ['Minutes', 'Memo', 'Circular', 'Notice'], 0, 'Minutes are the official notes of a meeting.'),
    Q('Which of these is verbal communication?', ['Speaking on the telephone', 'Body language', 'A facial expression', 'Posture'], 0, 'Verbal communication uses spoken or written words. The telephone uses speech.'),
    Q('What is a circular?', ['A short official message sent to many people', 'A personal diary', 'A job application', 'A report cover page'], 0, 'A circular gives the same official information to a group of people at once.'),
    Q('Which of these is NOT a part of a business letter?', ['Date', 'Salutation', 'Subject', 'Password'], 3, 'A business letter has a date, address, subject, salutation, body and closing. It has no password.'),
    Q('A report is usually written:', ['After completing a task or study', 'Only before starting a task', 'Only by customers', 'Without any facts'], 0, 'A report presents the facts, findings and suggestions of a completed task or study.'),
    Q('Which closing is best for a formal email?', ['Yours sincerely', 'See ya', 'Bye buddy', 'Later'], 0, 'Yours sincerely (or Yours faithfully) is a polite formal closing.'),
  ],

  ds: [
    Q('Which data structure is used in Breadth First Search?', ['Stack', 'Queue', 'Tree', 'Graph'], 1, 'BFS visits nodes level by level and uses a queue to remember the next nodes.'),
    Q('Which data structure is used in Depth First Search?', ['Queue', 'Stack', 'Array', 'Hash table'], 1, 'DFS goes deep into one branch first, so it uses a stack (or recursion).'),
    Q('The maximum number of nodes in a binary tree of height h (root at level 1) is:', ['2h', '2^h - 1', 'h²', 'h + 1'], 1, 'At most 1 + 2 + 4 + ... up to h levels, which is 2^h - 1 nodes.'),
    Q('Which sorting algorithm selects the smallest element and places it at the front repeatedly?', ['Bubble sort', 'Selection sort', 'Merge sort', 'Quick sort'], 1, 'Selection sort finds the minimum of the unsorted part and swaps it to the front.'),
    Q('Which of these is a linear data structure?', ['Tree', 'Graph', 'Stack', 'Heap'], 2, 'A stack stores elements in a single sequence, so it is linear. Trees, graphs and heaps are non-linear.'),
    Q('In a stack, the operation to add an element is called:', ['pop', 'push', 'enqueue', 'dequeue'], 1, 'push adds an element to the top of the stack. pop removes it.'),
    Q('What is the worst-case time complexity of linear search?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'In the worst case the element is last or missing, so all n items are checked.'),
  ],

  dco: [
    Q('The binary number 1101 is equal to which decimal number?', ['11', '13', '15', '21'], 1, '1101 = 8 + 4 + 0 + 1 = 13.'),
    Q('How many bits are there in one byte?', ['4', '8', '16', '32'], 1, 'One byte is 8 bits. It can store 2^8 = 256 different values.'),
    Q('Which gate gives output 0 only when all its inputs are 1?', ['AND', 'OR', 'NAND', 'XOR'], 2, 'NAND is NOT-AND. It gives 0 only when every input is 1.'),
    Q('Which flip-flop has an undefined output when both inputs are 1?', ['D flip-flop', 'T flip-flop', 'SR flip-flop', 'JK flip-flop'], 2, 'In a basic SR flip-flop, S = 1 and R = 1 is a forbidden input state.'),
    Q('Which of these is a volatile memory?', ['ROM', 'RAM', 'Hard disk', 'CD-ROM'], 1, 'RAM loses its contents when the power is switched off.'),
    Q('Which technique lets an I/O device send data directly to memory without the CPU?', ['Polling', 'Interrupt', 'DMA', 'Caching'], 2, 'DMA means Direct Memory Access. The CPU starts the transfer and continues its work.'),
    Q('The address bus carries:', ['Data values', 'Memory addresses', 'Control signals only', 'Power'], 0, 'The address bus carries the address of the memory or device that the CPU wants to use.'),
  ],

  cpp: [
    Q('Which access specifier makes members available only inside the class?', ['public', 'private', 'protected', 'global'], 1, 'private members can be used only by functions inside the same class.'),
    Q('What is the default access specifier for members of a class in C++?', ['public', 'private', 'protected', 'friend'], 1, 'In a class, members are private by default. In a struct they are public by default.'),
    Q('Which feature lets one function name have different forms?', ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'], 1, 'Polymorphism lets the same name work in different ways, such as function overloading and overriding.'),
    Q('Which keyword is used to declare a friend function?', ['friend', 'virtual', 'static', 'inline'], 0, 'A friend function can use the private members of the class that declares it.'),
    Q('Which is correct for single inheritance in C++?', ['class Derived : public Base', 'class Derived extends Base', 'class Derived inherits Base', 'class Derived <- Base'], 0, 'C++ uses a colon and the access mode: class Derived : public Base { };'),
    Q('Which operator allocates memory for one object on the heap?', ['malloc', 'new', 'create', 'alloc'], 1, 'new Student() creates an object on the heap and returns its pointer.'),
    Q('A copy constructor takes an argument of which type?', ['A reference to the same class', 'An integer', 'A pointer to void', 'No argument'], 0, 'A copy constructor takes a reference to an object of the same class, like Student(const Student &s).'),
  ],

  java: [
    Q('What is the full form of JVM?', ['Java Variable Machine', 'Java Virtual Machine', 'Java Version Manager', 'Just Virtual Memory'], 1, 'JVM means Java Virtual Machine. It runs Java bytecode on any platform.'),
    Q('Which block is used to handle an exception in Java?', ['catch', 'final', 'this', 'extends'], 0, 'The catch block handles an exception thrown inside a try block.'),
    Q('What is the size of an int in Java?', ['2 bytes', '4 bytes', '8 bytes', '1 byte'], 1, 'An int in Java is always 32 bits, which is 4 bytes.'),
    Q('Which Java feature frees objects that are no longer used?', ['Garbage collection', 'Destructor', 'Final method', 'Pointer'], 0, 'The garbage collector automatically removes objects that no program reference points to.'),
    Q('Which keyword refers to the current object in Java?', ['self', 'this', 'super', 'me'], 1, 'this refers to the current object. super refers to the parent class.'),
    Q('Which is the correct way to create an object of class Student?', ['Student s = new Student();', 'Student s = Student();', 'new Student s;', 'Student s = create Student();'], 0, 'new allocates the object and calls the constructor: Student s = new Student();'),
    Q('Which class is at the top of the Java exception hierarchy?', ['Exception', 'Throwable', 'Error', 'RuntimeException'], 1, 'Throwable is the root class. Exception and Error both extend Throwable.'),
  ],

  cn: [
    Q('How many layers are there in the TCP/IP model?', ['3', '4', '5', '7'], 1, 'The TCP/IP model has 4 layers: application, transport, internet and network access.'),
    Q('Which device connects computers in one network and forwards data by MAC address?', ['Router', 'Switch', 'Modem', 'Repeater'], 1, 'A switch works at the data link layer and forwards frames by MAC address.'),
    Q('Which protocol is used to transfer files between computers?', ['FTP', 'SMTP', 'DNS', 'HTTP'], 0, 'FTP means File Transfer Protocol. It uploads and downloads files between hosts.'),
    Q('Which network covers a city or a large campus?', ['LAN', 'MAN', 'PAN', 'VPN'], 1, 'MAN means Metropolitan Area Network. It covers a city or a large campus.'),
    Q('Which protocol loads a web page securely?', ['HTTP', 'HTTPS', 'FTP', 'Telnet'], 1, 'HTTPS is HTTP with encryption using SSL/TLS, so the data is protected.'),
    Q('Which IP address version is 32 bits long?', ['IPv2', 'IPv4', 'IPv6', 'IPv8'], 1, 'IPv4 has 32-bit addresses, written as four numbers from 0 to 255, like 192.168.1.1.'),
    Q('Which topology connects every device to every other device?', ['Star', 'Bus', 'Ring', 'Mesh'], 3, 'In a mesh topology each device has a direct link to every other device.'),
  ],

  python: [
    Q('Which of these is a valid variable name in Python?', ['2marks', 'my_marks', 'my-marks', 'class'], 1, 'A variable name can have letters, digits and underscores, but it cannot start with a digit or be a keyword.'),
    Q('What is the output of print("5" + "5")?', ['10', '55', 'Error', '5 5'], 1, 'Two strings joined with + are combined, so "5" + "5" gives "55".'),
    Q('Which keyword starts a loop over a sequence in Python?', ['loop', 'for', 'repeat', 'iterate'], 1, 'for item in items: repeats the block once for each item in the sequence.'),
    Q('What is the output of print(10 % 3)?', ['3', '1', '0', '3.33'], 1, '% gives the remainder. 10 divided by 3 is 3 with remainder 1.'),
    Q('Which Python data type stores a sequence of characters?', ['int', 'str', 'list', 'bool'], 1, 'str stores text, for example name = "Aman".'),
    Q('Which brackets create a dictionary in Python?', ['( )', '[ ]', '{ }', '< >'], 2, 'A dictionary uses curly braces with key: value pairs, like {"a": 1}.'),
    Q('Which keyword defines a class in Python?', ['class', 'struct', 'object', 'define'], 0, 'class Student: starts a new class definition.'),
  ],

  'sub1-y2': [
    Q('The number of edges in a complete graph with n vertices is:', ['n - 1', 'n(n - 1)/2', 'n²', '2n'], 1, 'Every vertex joins every other vertex: n(n - 1)/2 edges.'),
    Q('If p is true and q is false, then p AND q (p ∧ q) is:', ['True', 'False', 'Both', 'Cannot say'], 1, 'AND is true only when both statements are true. Here q is false, so the result is false.'),
    Q('The contrapositive of p → q is:', ['q → p', '¬p → ¬q', '¬q → ¬p', 'p ∧ ¬q'], 2, 'The contrapositive reverses and negates both parts: ¬q → ¬p. It has the same truth value as p → q.'),
    Q('A connected graph in which every vertex has an even degree has:', ['No cycles', 'An Euler circuit', 'No spanning tree', 'Only one edge'], 1, 'Euler\'s theorem: a connected graph has an Euler circuit if and only if every vertex has even degree.'),
    Q('The number of vertices in a graph is called its:', ['Order', 'Size', 'Degree', 'Rank'], 0, 'Order is the number of vertices. Size is the number of edges.'),
    Q('2^5 is equal to:', ['10', '25', '32', '64'], 2, '2^5 = 2 × 2 × 2 × 2 × 2 = 32.'),
    Q('Which of these is a valid proposition?', ['"2 + 2 = 4"', '"Please sit down"', '"What time is it?"', '"Open the door"'], 0, 'A proposition is a statement that is either true or false. Only "2 + 2 = 4" is a statement.'),
  ],

  'sub2-y2': [
    Q('Which of these is a fixed asset?', ['Cash', 'Building', 'Closing stock', 'Debtors'], 1, 'A building is used for a long time in the business, so it is a fixed asset.'),
    Q('Gross profit is equal to sales minus:', ['Net profit', 'Cost of goods sold', 'Capital', 'Drawings'], 1, 'Gross profit = Sales − Cost of goods sold.'),
    Q('Which of these is a book of original entry?', ['Ledger', 'Journal', 'Balance sheet', 'Trial balance'], 1, 'Transactions are first recorded in the journal, so it is the book of original entry.'),
    Q('On the balance sheet, capital is shown on which side?', ['Assets side', 'Liabilities side', 'Both sides', 'Neither side'], 1, 'Capital is owed to the owner, so it is shown on the liabilities side.'),
    Q('Which of these is an indirect expense?', ['Carriage inwards', 'Wages', 'Office salaries', 'Purchases'], 2, 'Office salaries are not tied to production, so they are an indirect expense.'),
    Q('A balance sheet shows the financial position as on:', ['A particular date', 'A full year only', 'The start of the business', 'The date of the audit only'], 0, 'A balance sheet is a statement of assets and liabilities on a single date.'),
    Q('Which of these is a liability?', ['Building', 'Creditors', 'Cash', 'Stock'], 1, 'Creditors are people the business must pay, so they are a liability.'),
  ],

  vbnet: [
    Q('What is the default file extension of a VB.Net source file?', ['.vb', '.vbn', '.net', '.cs'], 0, 'VB.Net code files use the .vb extension.'),
    Q('Which keyword is used to define a procedure that does not return a value?', ['Function', 'Sub', 'Class', 'Dim'], 1, 'A Sub performs a task and returns no value. A Function returns a value.'),
    Q('Which control shows a list of items for the user to select?', ['Label', 'ListBox', 'PictureBox', 'Timer'], 1, 'A ListBox displays a list of items and lets the user pick one or more.'),
    Q('Which structure is used to handle errors in VB.Net?', ['If...Then', 'Try...Catch', 'For...Next', 'Select...Case'], 1, 'Try...Catch catches runtime errors so the program does not stop.'),
    Q('What does IDE stand for?', ['Integrated Development Environment', 'Internal Data Engine', 'Internet Design Editor', 'Interface Display Element'], 0, 'An IDE gives the editor, compiler and debugger in one program, for example Visual Studio.'),
    Q('Which data type stores money values with high accuracy?', ['Integer', 'Decimal', 'Boolean', 'Char'], 1, 'Decimal stores numbers with fixed decimal places, so it is used for money.'),
    Q('Which property sets the name used for a control in code?', ['Text', 'Name', 'Tag', 'Caption'], 1, 'The Name property holds the identifier used in code, for example txtName.'),
  ],

  dbms: [
    Q('Which SQL command adds a new row to a table?', ['INSERT', 'SELECT', 'UPDATE', 'ALTER'], 0, 'INSERT INTO table VALUES (...) adds a new row.'),
    Q('Which SQL command deletes a table and its structure completely?', ['DELETE', 'DROP', 'UPDATE', 'ALTER'], 1, 'DROP TABLE removes both the data and the table structure. DELETE removes only rows.'),
    Q('Which of these is NOT an aggregate function in SQL?', ['SUM', 'AVG', 'COUNT', 'SELECT'], 3, 'SELECT is used to get rows. SUM, AVG and COUNT calculate a single result from many rows.'),
    Q('Which SQL clause sorts the result rows?', ['WHERE', 'ORDER BY', 'GROUP BY', 'HAVING'], 1, 'ORDER BY sorts the result, with ASC or DESC, for example ORDER BY name ASC.'),
    Q('Which of these is a DML command?', ['CREATE', 'INSERT', 'DROP', 'ALTER'], 1, 'DML commands work on data: SELECT, INSERT, UPDATE and DELETE.'),
    Q('What does DBMS stand for?', ['Data Bank Management System', 'Database Management System', 'Database Mapping Software', 'Data Backup and Management Service'], 1, 'DBMS means Database Management System, for example MySQL or SQL Server.'),
    Q('Which SQL command changes data in existing rows?', ['INSERT', 'UPDATE', 'SELECT', 'CREATE'], 1, 'UPDATE table SET column = value WHERE condition changes existing rows.'),
  ],

  php: [
    Q('Which superglobal holds session data in PHP?', ['$_POST', '$_SESSION', '$_GET', '$_SERVER'], 1, '$_SESSION stores data that stays available across pages for one user.'),
    Q('Which PHP function returns the length of a string?', ['len()', 'strlen()', 'count()', 'size()'], 1, 'strlen("BCA") returns 3.'),
    Q('Which operator joins two strings in PHP?', ['+', '.', '&', '++'], 1, 'The dot operator joins strings, for example "BCA" . " Student".'),
    Q('Which function redirects the browser to another page?', ['header()', 'redirect()', 'goto()', 'location()'], 0, 'header("Location: page.php") sends the browser to page.php.'),
    Q('Which function checks whether a variable is set?', ['empty()', 'isset()', 'is_null()', 'defined()'], 1, 'isset($name) returns true if $name exists and is not null.'),
    Q('Which method sends form data in the URL?', ['GET', 'POST', 'PUT', 'FTP'], 0, 'GET adds the form values to the URL as name=value pairs. POST sends them in the request body.'),
    Q('Which function removes spaces from the start and end of a string?', ['trim()', 'ltrim() only', 'clean()', 'strip()'], 0, 'trim("  hi  ") returns "hi". It removes spaces from both ends.'),
  ],

  ai: [
    Q('Who proposed the Turing Test?', ['John McCarthy', 'Alan Turing', 'Marvin Minsky', 'Herbert Simon'], 1, 'Alan Turing proposed the imitation game in 1950 to test machine intelligence.'),
    Q('Which type of machine learning uses data without labels?', ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning', 'Rule-based learning'], 1, 'Unsupervised learning finds patterns in unlabelled data, such as clustering customers.'),
    Q('Which language was designed for AI problem solving and symbolic computing?', ['COBOL', 'LISP', 'HTML', 'SQL'], 1, 'LISP (and Prolog) was created for symbolic AI and list processing.'),
    Q('A heuristic function in search estimates:', ['The cost to reach the goal from a node', 'The number of loops', 'The program size', 'The memory type'], 0, 'A heuristic is an educated guess of the remaining cost to the goal.'),
    Q('Which of these is an informed search algorithm?', ['Breadth First Search', 'Depth First Search', 'A* search', 'Linear search'], 2, 'A* search uses a heuristic to guide the search towards the goal.'),
    Q('A rule such as "IF fever THEN flu" in an expert system is called:', ['A production rule', 'A loop', 'An array', 'A network packet'], 0, 'Expert systems use production rules of the form IF condition THEN action or conclusion.'),
    Q('Which of these is NOT a branch of Artificial Intelligence?', ['Machine learning', 'Natural language processing', 'Computer vision', 'Spreadsheet formatting'], 3, 'Spreadsheet formatting is an office task, not an AI branch.'),
  ],

  multimedia: [
    Q('JPEG is a common file format for:', ['Audio', 'Images', 'Video only', 'Animation only'], 1, 'JPEG compresses still images and is widely used on the web and in cameras.'),
    Q('Which of these is a raster image format?', ['SVG', 'BMP', 'HTML', 'MP3'], 1, 'BMP stores an image as a grid of pixels. SVG is vector graphics.'),
    Q('The RGB color model is mainly used for:', ['Printed output', 'Screens and monitors', 'Audio recording', 'Text files'], 1, 'Screens show color with red, green and blue light. CMYK is for printing.'),
    Q('Which file format is used for compressed video?', ['MP4', 'JPG', 'WAV', 'TXT'], 0, 'MP4 stores compressed video, and it often carries audio too.'),
    Q('What does DPI stand for in images?', ['Dots Per Inch', 'Data Per Image', 'Digital Pixel Input', 'Draw Per Inch'], 0, 'DPI means Dots Per Inch and shows the print resolution of an image.'),
    Q('Which of these is an input device for multimedia?', ['Microphone', 'Speaker', 'Monitor', 'Printer'], 0, 'A microphone records sound and sends it to the computer.'),
    Q('Which compression reduces file size with some loss of quality?', ['Lossless compression', 'Lossy compression', 'Zip storage', 'None'], 1, 'Lossy compression (like JPEG and MP3) removes some data to make files much smaller.'),
  ],

  gs: [
    Q('Which is the largest state in India by area?', ['Madhya Pradesh', 'Rajasthan', 'Maharashtra', 'Uttar Pradesh'], 1, 'Rajasthan is the largest Indian state by area.'),
    Q('Who is called the Father of the Indian Constitution?', ['Mahatma Gandhi', 'B. R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Patel'], 1, 'Dr. B. R. Ambedkar was the chairman of the Drafting Committee of the Constitution.'),
    Q('The headquarters of the United Nations is in:', ['Geneva', 'New York', 'Paris', 'Vienna'], 1, 'The main office of the United Nations is in New York, USA.'),
    Q('Which is the national bird of India?', ['Parrot', 'Peacock', 'Eagle', 'Swan'], 1, 'The Indian peacock is the national bird of India.'),
    Q('India won its first Cricket World Cup in which year?', ['1975', '1983', '1996', '2011'], 1, 'India won the 1983 World Cup under the captaincy of Kapil Dev.'),
    Q('Which gas do plants take from the air for photosynthesis?', ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], 1, 'Plants use carbon dioxide and water to make food with the help of sunlight.'),
    Q('If 5 pens cost ₹40, what is the cost of 8 pens?', ['₹56', '₹64', '₹72', '₹80'], 1, 'One pen costs 40 ÷ 5 = ₹8, so 8 pens cost 8 × 8 = ₹64.'),
  ],

  hindi: [
    Q('"पुस्तक" का बहुवचन क्या है?', ['पुस्तकें', 'पुस्तकों', 'पुस्तक', 'पुस्तके'], 0, '"पुस्तक" का बहुवचन "पुस्तकें" है।'),
    Q('"सुबह" का विलोम शब्द है:', ['रात', 'शाम', 'दोपहर', 'दिन'], 1, 'सुबह का उल्टा शाम होता है।'),
    Q('"आँखों में धूल झोंकना" मुहावरे का अर्थ है:', ['साफ करना', 'धोखा देना', 'सो जाना', 'देखना'], 1, 'आँखों में धूल झोंकना का अर्थ है धोखा देना।'),
    Q('"बालक" का स्त्रीलिंग रूप है:', ['बालका', 'बालिका', 'बालकी', 'बाला'], 1, 'बालक का स्त्रीलिंग रूप बालिका है।'),
    Q('"जल" का पर्यायवाची शब्द है:', ['वायु', 'नीर', 'तेज', 'वन'], 1, 'जल के पर्यायवाची हैं: नीर, वारि, पानी, अंबु।'),
    Q('"चतुर" का विलोम शब्द है:', ['बुद्धिमान', 'मूर्ख', 'होशियार', 'समझदार'], 1, 'चतुर का उल्टा मूर्ख होता है।'),
    Q('"सुंदर" शब्द कौन-सा विशेषण है?', ['संख्यावाचक', 'गुणवाचक', 'परिमाणवाचक', 'सार्वनामिक'], 1, 'सुंदर वस्तु या व्यक्ति का गुण बताता है, इसलिए यह गुणवाचक विशेषण है।'),
  ],
};
