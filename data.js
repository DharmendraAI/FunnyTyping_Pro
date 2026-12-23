// SpeedType Pro - 10 Typing Modes x 10 Paragraphs (100 Total Texts)
const TYPING_DATA = {
  "english": {
    "label": "English",
    "icon": "📝",
    "paragraphs": [
      "Success is not final, failure is not fatal: it is the courage to continue that counts. Keep building projects every day to master your craft.",
      "JavaScript makes web pages alive. Once you understand DOM manipulation, events, and asynchronous logic, you can build almost anything on the web.",
      "Consistency beats intensity when learning software development. Writing clean and readable code is always better than writing clever but confusing code.",
      "Great developers are not people who never face bugs; they are people who stay calm, read the error message carefully, and debug step by step.",
      "Focus on progress rather than perfection. A small working project deployed online teaches you far more than ten unfinished ideas sitting on your laptop.",
      "Good communication is just as important as strong coding skills. Explaining your logic clearly in plain language helps your whole team move faster.",
      "Every expert was once a beginner who refused to quit. Spend thirty focused minutes practicing daily and watch how quickly your speed and confidence grow.",
      "Time management starts with eliminating distractions. Close unnecessary tabs, pick one meaningful task, and finish it before jumping to the next one.",
      "Reading other people's code is one of the fastest ways to improve. Explore open source repositories to learn better folder structures and naming habits.",
      "Technology changes every year, but strong fundamentals stay valuable forever. Master problem solving, clean logic, and curiosity to stay ahead."
    ]
  },
  "js": {
    "label": "JS Code",
    "icon": "⚡",
    "paragraphs": [
      "const fetchData = async (url) => { const res = await fetch(url); const data = await res.json(); return data.filter(item => item.active); };",
      "function debounce(fn, delay) { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }; }",
      "const users = [{ id: 1, role: 'dev' }, { id: 2, role: 'admin' }]; const admins = users.map(u => u.role.toUpperCase()); console.log(admins);",
      "const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0); console.log(`Total Bill: Rs. ${total}`);",
      "try { const raw = localStorage.getItem('tasks'); const tasks = raw ? JSON.parse(raw) : []; console.log(tasks.length); } catch (err) { console.error(err); }",
      "document.querySelector('#btn').addEventListener('click', (e) => { e.preventDefault(); document.body.classList.toggle('dark-mode'); });",
      "const uniqueNums = [...new Set([4, 2, 7, 2, 9, 4, 1])].sort((a, b) => a - b); console.log('Sorted Unique:', uniqueNums);",
      "const student = { name: 'Aman', scores: { js: 92, react: 88 } }; const jsScore = student.scores?.js ?? 0; console.log(jsScore);",
      "function createCounter(start = 0) { let count = start; return () => { count += 1; return count; }; } const nextId = createCounter(100);",
      "Promise.all([fetch('/api/users'), fetch('/api/posts')]).then(([u, p]) => console.log(u.status, p.status)).catch(err => console.warn(err));"
    ]
  },
  "shayari": {
    "label": "Shayari",
    "icon": "✨",
    "paragraphs": [
      "Manzil unhi ko milti hai jinke sapno me jaan hoti hai, pankhon se kuch nahi hota hauslon se udaan hoti hai.",
      "Waqt se ladkar jo naseeb badal de, insaan wahi jo apni taqdeer badal de, kal kya hoga kabhi mat socho, kya pata kal waqt khud apni tasveer badal de.",
      "Safar me mushkilein aayein toh himmat aur badhti hai, koi agar raasta roke toh jurrat aur badhti hai.",
      "Rakh hausla wo manzar bhi aayega, pyaase ke paas chal kar samandar bhi aayega, thak kar na baith ae manzil ke musafir, manzil bhi milegi aur milne ka maza bhi aayega.",
      "Zindagi ki asli udaan abhi baaki hai, hamare iraadon ka imtihaan abhi baaki hai, abhi toh naapi hai mutthi bhar zameen, abhi toh sara aasmaan baaki hai.",
      "Hawaon ke bharose mat ud, chattanein toofano ka bhi rukh mod deti hain, apne pankhon par bharosa rakh, hawaon ke bharose toh patangein uda karti hain.",
      "Kamyabi haathon ki lakeeron me nahi, maathe ke paseene me hoti hai, jo mehnat se dosti kar le, uski har subah haseen hoti hai.",
      "Chhote chhote kadam hi bade safar tay karte hain, jo har roz thoda behtar bante hain wahi itihaas rachte hain.",
      "Haar kar baith jana meri fitrat me nahi, gir kar uthna hi toh asli jeet ki shuruat hai, aaj andhera sahi par kal suraj zaroor niklega.",
      "Khud par yakeen rakhna seekh le dost, duniya toh tabhi taaliyan bajati hai jab tu apni mehnat se khud ko saabit kar deta hai."
    ]
  },
  "python": {
    "label": "Python",
    "icon": "🐍",
    "paragraphs": [
      "def is_palindrome(text): clean = text.lower().replace(' ', ''); return clean == clean[::-1]",
      "numbers = [12, 45, 7, 23, 56, 89, 34]; evens = [n for n in numbers if n % 2 == 0]; print('Even numbers:', evens)",
      "student = {'name': 'Dharmendra', 'skills': ['Python', 'MERN'], 'score': 94}; print(f\"{student['name']} scored {student['score']}%\")",
      "with open('notes.txt', 'r', encoding='utf-8') as file: lines = [line.strip() for line in file if line.strip()]",
      "import json; data = {'status': 'ok', 'count': 5}; payload = json.dumps(data, indent=2); print(payload)",
      "def fibonacci(limit): a, b = 0, 1; result = []; while a <= limit: result.append(a); a, b = b, a + b; return result",
      "scores = {'HTML': 90, 'CSS': 85, 'JS': 95, 'React': 92}; avg = sum(scores.values()) / len(scores); print(round(avg, 2))",
      "try: value = int(input('Enter age: ')); print('Valid age' if value > 0 else 'Invalid'); except ValueError: print('Numbers only')",
      "words = ['apple', 'banana', 'apple', 'orange', 'banana']; freq = {w: words.count(w) for w in set(words)}; print(freq)",
      "class Task: def __init__(self, title): self.title = title; self.done = False; def complete(self): self.done = True"
    ]
  },
  "htmlcss": {
    "label": "HTML & CSS",
    "icon": "🎨",
    "paragraphs": [
      "<header class=\"navbar\"><a href=\"#home\" class=\"logo\">SpeedType</a><nav><a href=\"#modes\">Modes</a><a href=\"#about\">About</a></nav></header>",
      ".container { display: flex; justify-content: space-between; align-items: center; gap: 16px; max-width: 1200px; margin: 0 auto; }",
      "<form action=\"/register\" method=\"POST\"><label for=\"email\">Email</label><input id=\"email\" type=\"email\" required /><button type=\"submit\">Join</button></form>",
      ".grid-layout { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; padding: 24px; }",
      "@media (max-width: 768px) { .sidebar { display: none; } .main-content { width: 100%; padding: 12px; } }",
      "<section class=\"hero\"><h1>Build Fast Web Apps</h1><p>Semantic HTML5 improves accessibility and search rankings.</p></section>",
      ".btn-primary { background: #38bdf8; color: #0f172a; border: none; border-radius: 8px; padding: 10px 20px; cursor: pointer; }",
      "<table class=\"scores\"><thead><tr><th>Player</th><th>WPM</th><th>Accuracy</th></tr></thead><tbody><tr><td>Rahul</td><td>72</td><td>98%</td></tr></tbody></table>",
      ".card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25); transition: all 0.25s ease; }",
      "<img src=\"assets/banner.png\" alt=\"Developer Desk Setup\" loading=\"lazy\" width=\"640\" height=\"360\" />"
    ]
  },
  "react": {
    "label": "React & MERN",
    "icon": "⚛️",
    "paragraphs": [
      "const [count, setCount] = useState(0); return <button onClick={() => setCount(prev => prev + 1)}>Clicked {count} times</button>;",
      "useEffect(() => { fetch('/api/users').then(res => res.json()).then(data => setUsers(data)).finally(() => setLoading(false)); }, []);",
      "export default function StudentCard({ name, course, batch }) { return <div className=\"card\"><h3>{name}</h3><p>{course} - {batch}</p></div>; }",
      "app.get('/api/students/:id', (req, res) => { const student = students.find(s => s.id === Number(req.params.id)); res.json({ data: student }); });",
      "const handleChange = (e) => { setFormData(prev => ({ ...prev, [e.target.name]: e.target.value })); };",
      "app.use(express.json()); app.use((req, res, next) => { console.log(req.method, req.url); next(); });",
      "return <ul>{products.map(item => <li key={item.id}>{item.title} - Rs. {item.price}</li>)}</ul>;",
      "if (loading) return <p>Loading dashboard...</p>; if (error) return <p className=\"error\">{error}</p>;",
      "const router = express.Router(); router.post('/login', validateBody, authController.loginUser); module.exports = router;",
      "const filtered = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase())); setVisibleTasks(filtered);"
    ]
  },
  "tech": {
    "label": "Tech & AI",
    "icon": "🤖",
    "paragraphs": [
      "Artificial intelligence is transforming software engineering by automating repetitive boilerplate code while letting humans focus on system architecture and creativity.",
      "Cloud computing allows startups to launch global applications in minutes without buying expensive physical servers or managing complex data center hardware.",
      "Cybersecurity starts with simple daily habits such as using strong unique passwords, enabling two factor authentication, and keeping your software updated.",
      "Open source communities power most of the modern internet. Tools like Linux, Git, Node.js, and React exist because thousands of developers shared their work.",
      "REST APIs connect mobile apps, web browsers, and backend databases using standard HTTP methods like GET, POST, PUT, PATCH, and DELETE.",
      "Version control with Git lets developers experiment safely on separate branches, review code changes, and roll back mistakes without losing important work.",
      "Responsive web design ensures that a single website looks sharp and stays easy to use across laptops, tablets, and smartphones of every screen size.",
      "Machine learning models learn patterns from large datasets to power voice assistants, fraud detection systems, smart recommendations, and medical image analysis.",
      "Good database indexing can turn a slow query that takes five seconds into an instant lookup that finishes in under ten milliseconds.",
      "Edge computing brings data processing closer to users, reducing latency for real time gaming, video streaming, and smart Internet of Things devices."
    ]
  },
  "hinglish": {
    "label": "Hinglish",
    "icon": "💬",
    "paragraphs": [
      "Coding seekhne ka sabse best tareeka hai roz thoda practice karna. Sirf video dekhne se kuch nahi hota jab tak khud VS Code me error solve na karo.",
      "Subah ki chai aur ek fresh terminal window ka alag hi maza hai. Jab bina kisi error ke server port 5000 par chal jata hai toh din ban jata hai.",
      "Kabhi kabhi ek chhota sa semicolon ya typo do ghante kharab kar deta hai, aur jab bug milta hai toh khud par hasi aa jati hai.",
      "Apne projects ko GitHub par zaroor upload karo aur achha README likho, kyunki interview me resume se zyada aapka live kaam bolta hai.",
      "Dost ke saath baith kar project discuss karne se naye ideas milte hain aur mushkil concepts bhi aasaani se samajh aa jate hain.",
      "Har roz kam se kam pandrah minute typing practice karne se na sirf speed badhti hai balki bina keyboard dekhe code likhne ki aadat pad jati hai.",
      "Agar kisi topic me atak jao toh ghabrao mat, documentation padho, console log lagao, aur step by step problem ko chhote hisson me tod do.",
      "College ke saath practical skills par dhyan dena bahut zaroori hai. Real world projects aapko placement aur freelancing dono me aage rakhte hain.",
      "Rat race me bhaagne se accha hai apni pace par consistent raho. Jo log roz thoda thoda seekhte hain wahi long term me aage nikalte hain.",
      "Jab pehli baar aapki banayi website live URL par khulti hai aur doston ko pasand aati hai, us feeling ka koi muqabla nahi hota."
    ]
  },
  "symbols": {
    "label": "Numbers & Symbols",
    "icon": "🔢",
    "paragraphs": [
      "Order #4829 confirmed! Total: Rs. 1,499.50 (10% off) | Track at https://shop.example.com/track?id=4829",
      "Server IP: 192.168.1.25:5000 | API_KEY=dev_98a7-bc34 | Status: 200 OK (Latency: 14.8ms)",
      "Formula: (a + b)^2 = a^2 + 2ab + b^2; Check: (3 + 4)^2 = 9 + 24 + 16 = 49 [100% accurate]",
      "Contact support@speedtype.dev or call +91-98765-43210 between 09:30 AM & 06:45 PM (Mon-Sat).",
      "Array indexes: arr[0] = 15, arr[1] = 30, arr[2] = 45; Sum = 90; Avg = 90 / 3 = 30.00;",
      "Regex check: /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$/ matches valid email strings cleanly!",
      "Invoice #2026-09: Qty 12 x $18.75 = $225.00 + Tax (18%) $40.50 => Grand Total: $265.50.",
      "Git log: commit 7f3a9c1 (HEAD -> main, origin/main) | +142 insertions(+), -28 deletions(-)",
      "JSON payload: {\"id\": 101, \"active\": true, \"tags\": [\"js\", \"mern\"], \"score\": 98.5}",
      "Schedule: 07:00 Workout | 09:15 Standup | 13:30 Lunch | 16:45 Code Review | 21:00 Revision!"
    ]
  },
  "story": {
    "label": "Story Mode",
    "icon": "📖",
    "paragraphs": [
      "Rohan opened his old laptop at midnight while rain tapped gently against the window. After three failed attempts, his first web app finally loaded without a single red error.",
      "In a quiet town beside the river, an old clockmaker repaired watches that everyone else had given up on. He always said patience can fix almost anything broken.",
      "The train pulled into Lucknow station just as the morning mist began to lift. A young traveler stepped onto the platform carrying a backpack full of notebooks and big plans.",
      "Meera found a dusty key behind the library shelf and wondered which locked door it belonged to. By sunset, it had led her to a forgotten rooftop garden above the city.",
      "During the final ten minutes of the hackathon, the Wi-Fi dropped across the hall. Instead of panicking, the team switched to a local demo and won first prize.",
      "Every evening, the streetlights flickered on one by one along the market road. Tea sellers poured steaming cups while students debated startups, cricket, and exams.",
      "A small paper boat drifted past the puddles after the first monsoon shower. Two children raced beside it, cheering as it survived every swirl in the narrow stream.",
      "When the power went out before his presentation, Aarav closed his slides and drew the entire system diagram on the whiteboard. The judges were even more impressed.",
      "The lighthouse keeper climbed ninety stone steps every dusk to check the spinning lamp. Ships miles away in the dark sea trusted that single steady beam of light.",
      "At the edge of the park, an old banyan tree shaded benches where three generations had shared stories. Its roots ran deep, reminding everyone that strong growth takes time."
    ]
  }
};
