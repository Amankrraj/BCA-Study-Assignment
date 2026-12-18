import { Q } from './helpers.js';

// More quiz questions for every subject, added to the question bank.
export const EXTRA_QUIZ_2 = {
  cf: [
    Q('Which of these is an example of application software?', ['Windows', 'MS Word', 'BIOS', 'Device driver'], 1, 'MS Word is an application program. Windows is an operating system and BIOS/drivers are system software.'),
    Q('Which memory is non-volatile?', ['RAM', 'Cache', 'ROM', 'Register'], 2, 'ROM keeps its data without power. RAM, cache and registers lose their data when power is off.'),
    Q('Which device is used to input sound into a computer?', ['Microphone', 'Speaker', 'Monitor', 'Printer'], 0, 'A microphone captures sound and sends it to the computer.'),
  ],
  office: [
    Q('Which Excel function returns the number of cells that contain numbers in a range?', ['COUNT', 'COUNTA', 'SUM', 'AVERAGE'], 0, 'COUNT counts only cells with numbers, for example =COUNT(A1:A10).'),
    Q('Which MS Word feature joins many documents into one mailing?', ['Mail Merge', 'Track Changes', 'Word Art', 'Spell Check'], 0, 'Mail Merge creates letters, labels or envelopes from a list of names and addresses.'),
    Q('Which PowerPoint view is used to arrange and reorder slides?', ['Slide Sorter view', 'Slide Show view', 'Notes Page view', 'Reading view'], 0, 'Slide Sorter view shows all slides as thumbnails so you can drag them into order.'),
  ],
  web: [
    Q('Which HTML tag defines a table row?', ['<td>', '<tr>', '<th>', '<table>'], 1, '<tr> creates a row inside a table.'),
    Q('Which CSS property sets the space between the content and the border of an element?', ['margin', 'padding', 'border-spacing', 'gap'], 1, 'padding is the space inside the border. margin is the space outside it.'),
    Q('Which JavaScript keyword declares a variable that cannot be reassigned?', ['var', 'let', 'const', 'static'], 2, 'const creates a constant. Its value cannot be changed after it is set.'),
  ],
  cprog: [
    Q('Which C statement is used to make a choice between two or more blocks of code?', ['if', 'for', 'while', 'switch'], 0, 'if (condition) { } else { } chooses a block based on a condition.'),
    Q('Which header file is needed for printf() and scanf() in C?', ['<conio.h>', '<stdio.h>', '<stdlib.h>', '<string.h>'], 1, 'stdio.h contains the declarations of printf() and scanf().'),
    Q('What does the sizeof operator return in C?', ['The value of a variable', 'The number of bytes used by a type or variable', 'The address of a variable', 'The data type name'], 1, 'sizeof gives the size in bytes, for example sizeof(int) is usually 4.'),
  ],
  os: [
    Q('Which part of the operating system manages memory allocation?', ['File manager', 'Memory manager', 'Process scheduler', 'Device driver'], 1, 'The memory manager keeps track of free and used memory and allocates it to processes.'),
    Q('Which command shows the current working directory in Linux?', ['ls', 'pwd', 'cd', 'dir'], 1, 'pwd prints the path of the directory you are in.'),
    Q('Which scheduling algorithm gives every process a fixed time slice in turn?', ['FCFS', 'SJF', 'Round Robin', 'Priority'], 2, 'Round Robin runs each process for a fixed time quantum and then moves to the next process in the queue.'),
  ],
  sad: [
    Q('Which model is also called the linear sequential life cycle model?', ['Waterfall model', 'Spiral model', 'Agile model', 'Prototype model'], 0, 'The Waterfall model moves in a straight line from one phase to the next without going back.'),
    Q('Which testing is done by the developers while they write code?', ['Unit testing', 'Acceptance testing', 'Beta testing', 'System testing'], 0, 'Unit testing checks one small part (unit) of the program, often by the developer who wrote it.'),
    Q('Which document describes what the software must do for the user?', ['SRS', 'Test plan', 'User manual', 'Source code'], 0, 'SRS means Software Requirements Specification. It lists the functions and limits of the software.'),
  ],
  'sub1-y1': [
    Q('Which of these is an output device?', ['Keyboard', 'Mouse', 'Monitor', 'Scanner'], 2, 'A monitor shows the result of processing, so it is an output device.'),
    Q('Which of these is used to connect to the internet at home?', ['Modem', 'Printer', 'Scanner', 'Plotter'], 0, 'A modem connects your computer to the internet through a telephone or cable line.'),
    Q('Which of these is an example of a web browser?', ['Google Chrome', 'Microsoft Word', 'Windows', 'Gmail'], 0, 'Google Chrome is a browser used to open web pages. Gmail is a web service.'),
  ],
  'sub2-y1': [
    Q('Which of these is a non-verbal form of communication?', ['A phone call', 'An email', 'A smile', 'A letter'], 2, 'A smile uses no words, so it is non-verbal communication.'),
    Q('Which document is sent to ask for a job?', ['Resume', 'Invoice', 'Receipt', 'Memo'], 0, 'A resume (or CV) lists your education and skills when you apply for a job.'),
    Q('Which of these is a formal way to address a letter to an unknown person?', ['Dear Sir/Madam', 'Hi friend', 'Hey there', 'Yo'], 0, 'Dear Sir/Madam is a polite and formal salutation when you do not know the name.'),
  ],
  ds: [
    Q('Which traversal visits the root, then the left subtree, then the right subtree?', ['Inorder', 'Preorder', 'Postorder', 'Level order'], 1, 'Preorder visits root first, then left, then right.'),
    Q('Which data structure is used to undo the last action in a text editor?', ['Queue', 'Stack', 'Tree', 'Graph'], 1, 'Undo works like a stack: the last change is the first one undone (LIFO).'),
    Q('What is the time complexity of binary search in the worst case?', ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'], 2, 'Binary search halves the search space each step, so it takes O(log n) time.'),
  ],
  dco: [
    Q('The decimal number 25 is written in binary as:', ['1001', '11001', '10101', '11100'], 1, '25 = 16 + 8 + 1 = 11001 in binary.'),
    Q('Which logic gate is called the universal gate along with NOR?', ['AND', 'OR', 'NAND', 'XOR'], 2, 'NAND (and NOR) are universal gates: any other gate can be built from them.'),
    Q('Which device converts digital data into analog signals for transmission?', ['Modem', 'Router', 'Switch', 'Hub'], 0, 'A modem modulates digital data into analog signals and demodulates them back.'),
  ],
  cpp: [
    Q('Which C++ feature lets a derived class provide its own version of a base class function?', ['Overloading', 'Overriding', 'Encapsulation', 'Abstraction'], 1, 'Overriding lets a derived class redefine a virtual function of the base class.'),
    Q('Which keyword is used to create an abstract class in C++?', ['abstract', 'virtual', 'pure virtual function', 'interface'], 2, 'A class becomes abstract when it has at least one pure virtual function (virtual void f() = 0;).'),
    Q('Which of these is used to handle exceptions in C++?', ['try, catch, throw', 'if, else, switch', 'for, while, do', 'class, struct, union'], 0, 'C++ uses try for the risky code, throw to raise an error, and catch to handle it.'),
  ],
  java: [
    Q('Which Java keyword is used to inherit a class?', ['implements', 'extends', 'inherits', 'super'], 1, 'class Child extends Parent { } makes Child inherit from Parent.'),
    Q('Which method is called when an object is created in Java?', ['finalize()', 'main()', 'constructor', 'toString()'], 2, 'The constructor runs automatically when you create an object with new.'),
    Q('Which collection in Java stores unique elements with no duplicates?', ['ArrayList', 'LinkedList', 'HashSet', 'Vector'], 2, 'A HashSet stores only unique elements. Duplicates are ignored.'),
  ],
  cn: [
    Q('Which layer of the OSI model handles routing of packets?', ['Physical', 'Data link', 'Network', 'Transport'], 2, 'The network layer routes packets from source to destination using IP addresses.'),
    Q('Which device connects different networks together?', ['Switch', 'Hub', 'Router', 'Repeater'], 2, 'A router connects networks and forwards packets between them.'),
    Q('Which protocol is used to send email?', ['SMTP', 'POP3', 'IMAP', 'FTP'], 0, 'SMTP (Simple Mail Transfer Protocol) sends email from client to server.'),
  ],
  python: [
    Q('Which Python keyword is used to define a function?', ['function', 'def', 'fun', 'define'], 1, 'def greet(): starts a function definition in Python.'),
    Q('Which Python method adds an item to the end of a list?', ['append()', 'add()', 'insert()', 'push()'], 0, 'list.append(item) adds the item to the end of the list.'),
    Q('Which Python statement is used to handle errors?', ['try...except', 'if...else', 'for...in', 'while...do'], 0, 'try: risky code  except: handle error  runs the except block when an error occurs.'),
  ],
  'sub1-y2': [
    Q('A graph with no cycles is called a:', ['Tree', 'Forest', 'Complete graph', 'Null graph'], 0, 'A tree is a connected graph with no cycles.'),
    Q('Which of these is a contradiction?', ['p ∨ ¬p', 'p ∧ ¬p', 'p → p', 'p ↔ p'], 1, 'p ∧ ¬p is always false, so it is a contradiction.'),
    Q('The number of edges in a tree with n vertices is:', ['n', 'n - 1', 'n + 1', '2n'], 1, 'A tree with n vertices always has exactly n - 1 edges.'),
  ],
  'sub2-y2': [
    Q('Which of these is a current asset?', ['Land', 'Building', 'Cash', 'Machinery'], 2, 'Cash is a current asset because it is already money or will be converted within one year.'),
    Q('What is the accounting equation?', ['Assets = Liabilities + Capital', 'Assets = Liabilities - Capital', 'Capital = Assets + Liabilities', 'Liabilities = Assets + Capital'], 0, 'Assets = Liabilities + Capital. It must always balance.'),
    Q('Which of these is a capital receipt?', ['Sale of goods', 'Sale of machinery', 'Interest received', 'Commission earned'], 1, 'Sale of machinery is a capital receipt because it comes from selling a fixed asset. Sale of goods is a revenue receipt.'),
  ],
  vbnet: [
    Q('Which loop in VB.Net repeats while a condition is true?', ['For...Next', 'Do...Loop While', 'Select...Case', 'If...Then'], 1, 'Do...Loop While condition repeats the block until the condition becomes false.'),
    Q('Which event runs when a form loads in VB.Net?', ['Form_Load', 'Form_Click', 'Form_Close', 'Form_KeyDown'], 0, 'The Form_Load event runs once when the form is first shown.'),
    Q('Which statement is used to exit a loop early in VB.Net?', ['Break', 'Exit For', 'Return', 'Stop'], 1, 'Exit For leaves a For loop immediately. Exit Do leaves a Do loop.'),
  ],
  dbms: [
    Q('Which SQL clause filters groups created by GROUP BY?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 1, 'HAVING filters groups, while WHERE filters rows before grouping.'),
    Q('Which of these is a NoSQL database?', ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'], 2, 'MongoDB stores documents instead of rows in tables, so it is a NoSQL database.'),
    Q('Which key uniquely identifies a row in a table?', ['Foreign key', 'Primary key', 'Candidate key', 'Composite key'], 1, 'A primary key is a column (or set of columns) whose value is unique for every row.'),
  ],
  php: [
    Q('Which PHP function is used to connect to a MySQL database with mysqli?', ['mysqli_connect()', 'mysql_open()', 'db_connect()', 'pdo_open()'], 0, 'mysqli_connect(host, user, password, database) opens a connection to MySQL.'),
    Q('Which PHP superglobal holds data sent by a form using the POST method?', ['$_GET', '$_POST', '$_REQUEST', '$_FILES'], 1, '$_POST contains the values sent by a form with method="post".'),
    Q('Which PHP function is used to include a file only once?', ['include()', 'require()', 'include_once()', 'load()'], 2, 'include_once() includes the file only if it has not already been included.'),
  ],
  ai: [
    Q('Which search algorithm is complete and optimal when all step costs are equal?', ['Depth First Search', 'Breadth First Search', 'Greedy Best First Search', 'Hill climbing'], 1, 'Breadth First Search finds the shallowest goal first, so it is complete and optimal for equal costs.'),
    Q('Which of these is a weak (narrow) AI system?', ['A chess-playing program', 'A system that thinks like a human in every way', 'A robot with feelings', 'A machine with consciousness'], 0, 'A chess program is narrow AI: it does one task well but cannot do others.'),
    Q('Which data structure is used in Breadth First Search?', ['Stack', 'Queue', 'Tree', 'Priority queue'], 1, 'BFS uses a queue to visit nodes level by level.'),
  ],
  multimedia: [
    Q('Which of these is a vector graphics format?', ['BMP', 'JPEG', 'SVG', 'PNG'], 2, 'SVG stores images as shapes and lines, so it can be scaled without losing quality.'),
    Q('Which of these is a common audio file format?', ['MP3', 'JPEG', 'MP4', 'GIF'], 0, 'MP3 stores compressed audio. JPEG is for images and MP4 is for video.'),
    Q('Which color model is used for printing?', ['RGB', 'CMYK', 'HSV', 'HSL'], 1, 'CMYK (cyan, magenta, yellow, black) is used for printing. RGB is for screens.'),
  ],
  gs: [
    Q('Which is the capital of India?', ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'], 1, 'New Delhi is the capital of India.'),
    Q('Which is the national animal of India?', ['Lion', 'Tiger', 'Elephant', 'Peacock'], 1, 'The Bengal tiger is the national animal of India.'),
    Q('Who was the first Prime Minister of India?', ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Sardar Patel', 'Dr. Rajendra Prasad'], 1, 'Jawaharlal Nehru became the first Prime Minister of India in 1947.'),
  ],
  hindi: [
    Q('"नेत्र" का पर्यायवाची शब्द है:', ['कान', 'आँख', 'नाक', 'हाथ'], 1, 'नेत्र का अर्थ आँख है।'),
    Q('"पुस्तकालय" का अर्थ है:', ['पुस्तकों का घर', 'पुस्तकों का बाजार', 'पुस्तकों का विद्यालय', 'पुस्तकों का कारखाना'], 0, 'पुस्तकालय वह स्थान है जहाँ पुस्तकें रखी जाती हैं।'),
    Q('"मूर्ख" का विलोम शब्द है:', ['बुद्धिमान', 'सुंदर', 'मेहनती', 'साहसी'], 0, 'मूर्ख का उल्टा बुद्धिमान होता है।'),
  ],
};
