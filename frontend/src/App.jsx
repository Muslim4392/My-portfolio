import { useEffect, useState } from "react";

function App() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetch("https://my-portfolio-eight-tawny-92.vercel.app/api/projects").then(r=>r.json()).then(d=>setProjects(d)).catch(()=>{});
    fetch("https://my-portfolio-eight-tawny-92.vercel.app/api/skills").then(r=>r.json()).then(d=>setSkills(d)).catch(()=>{});
  }, []);

  // Agar backend se skills na aayen to ye dikhayega
  const defaultSkills = [
    { _id: "1", name: "React.js", level: 85 },
    { _id: "2", name: "Node.js", level: 80 },
    { _id: "3", name: "MongoDB", level: 75 },
    { _id: "4", name: "Express.js", level: 78 },
    { _id: "5", name: "JavaScript", level: 88 },
  ];
  const showSkills = skills.length > 0 ? skills : defaultSkills;

  const experience = [
    { role: "Full stack developer", company: "Freelance / Personal Projects", time: "2026 - 2027", desc: "I create a full stack resposive, Userfreindly web application.Using frontend & Bacekend both, Express, Node.js, Rest Api, MongoDb use in backend"},
    { role: "Frontend Developer", company: "Self Learning Projects", time: "2025 - 2026", desc: "HTML, CSS, JavaScript , React, Bootstrap, Context Api include in frontend development journey. And also create 20+ Frontend Projects." },
  ];

  const card = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "18px", padding: "22px" };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#070B14", color: "white", minHeight: "100vh", width: "100%",margin:"0",boxSizing:"border-box",overflowX:"hidden" }}>
      
      {/* NAVBAR */}
      <div style={{ display: "flex", justifyContent: "space-between", top: "0", alignItems: "center", padding: "18px 50px",position:"fixed",left:"0",right:"0",background:"#070B14",zIndex:"1000",boxSizing:"border-box" }}>
        <b style={{ fontSize: "22px" }}>M<span style={{ color: "#00E5FF" }}>.</span>M</b>
        <div style={{ display: "flex", gap: "22px", fontSize: "14px", color: "#cbd5e1" }}>
          <a href="#about" style={{ color: "white", textDecoration: "none" }}>About</a>
          <a href="#skills" style={{ color: "white", textDecoration: "none" }}>Skills</a>
          <a href="#experience" style={{ color: "white", textDecoration: "none" }}>Experience</a>
          <a href="#projects" style={{ color: "white", textDecoration: "none" }}>Projects</a>
          <a href="#contact" style={{ background: "#00E5FF", color: "black", padding: "7px 16px", borderRadius: "20px", fontWeight: "bold", textDecoration: "none" }}>Hire Me</a>
        </div>
      </div>

      {/* HERO - PHOTO WALA */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", padding: "60px 5%", gap: "30px" }}>
        <div style={{ flex: "1", minWidth: "300px" }}>
          <span style={{ background: "#1e293b", color: "#00E5FF", padding: "7px 14px", borderRadius: "20px", fontSize: "13px" }}>● Available for Work</span>
          <h1 style={{ fontSize: "52px", lineHeight: "1.1", margin: "20px 0 10px",color:"white" }}>Hi, I'm a<br /><span style={{ background: "linear-gradient(90deg,#00E5FF,#7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>M.Muslim</span></h1>
          <h3 style={{ color: "#cbd5e1", fontWeight: "normal" }}>MERN Stack Developer | Peshawar, Pakistan</h3>
          <p style={{ color: "#94a3b8", lineHeight: "1.6", maxWidth: "520px" }}>I build fast, modern and mobile-friendly websites. My work us to turn your idea into a beautiful live website.</p>
          <div style={{ display: "flex", gap: "12px", marginTop: "22px" }}>
            <a href="#projects" style={{ background: "#00E5FF", color: "black", padding: "12px 24px", borderRadius: "25px", fontWeight: "bold", textDecoration: "none" }}>View My Work →</a>
            <a href="#contact" style={{ border: "1px solid white", color: "white", padding: "12px 24px", borderRadius: "25px", textDecoration: "none" }}>Contact Me</a>
          </div>
          <div style={{ display: "flex", gap: "25px", marginTop: "30px" }}>
            <div><b style={{ fontSize: "22px" }}>30+</b><br /><span style={{ color: "#94a3b8", fontSize: "13px" }}>Projects</span></div>
            <div><b style={{ fontSize: "22px" }}>1+ Year</b><br /><span style={{ color: "#94a3b8", fontSize: "13px" }}>Experience</span></div>
            <div><b style={{ fontSize: "22px" }}>100%</b><br /><span style={{ color: "#94a3b8", fontSize: "13px" }}>Dedication</span></div>
          </div>
        </div>

        {/* PHOTO */}
        <div style={{ textAlign: "center" }}>
          <div style={{ width: "300px", height: "300px", borderRadius: "50%", padding: "6px", background: "linear-gradient(135deg,#00E5FF,#7C3AED)" }}>
            <img src="/me.jpg" alt="My Photo" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%", border: "4px solid #070B14" }} />
          </div>
          <p style={{ color: "#94a3b8", fontSize: "13px", marginTop: "12px" }}>My photo</p>
        </div>
      </div>

      {/* ABOUT + SKILLS */}
      <div id="about" style={{ padding: "20px 5%", display: "flex", flexWrap: "wrap", gap: "20px" }}>
        <div style={{ ...card, flex: "1", minWidth: "300px" }}>
          <h2 style={{color:"blue"}}>About Me</h2>
          <p style={{ color: "#cbdde1", lineHeight: "1.7" }}>Assalam-o-Alaikum! My name is Muhammad Muslim. I am a full stack developer MERN in Peshawar,KpK,Pakistan. I like to built modern,fast and user-friendly websites.</p>
          <p style={{ color: "#cbd5e1" }}><b>📍 Location:</b> Peshawar, KPK, Pakistan<br /><b>📧 Email:</b> muslim439218@gmail.com<br /><b>📱 Phone:</b> 03439218641</p>
        </div>

        <div id="skills" style={{ ...card, flex: "1", minWidth: "300px" }}>
          <h2 style={{color:"white"}}>💻 My Skills</h2>
          {showSkills.map(s => (
            <div key={s._id} style={{ margin: "12px 0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}><b>{s.name}</b><span>{s.level}%</span></div>
              <div style={{ background: "#334155", height: "8px", borderRadius: "10px", marginTop: "5px", overflow: "hidden" }}>
                <div style={{ background: "linear-gradient(90deg,#00E5FF,#7C3AED)", width: `${s.level}%`, height: "100%" }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EXPERIENCE */}
      <div id="experience" style={{ padding: "30px 5%" }}>
        <h2 style={{ fontSize: "28px",color:"white" }}>💼 Experience</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "15px" }}>
          {experience.map((e, i) => (
            <div key={i} style={{ ...card, borderLeft: "4px solid #00E5FF" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}><h3 style={{ margin: 0 }}>{e.role}</h3><span style={{ background: "#00E5FF", color: "black", padding: "4px 10px", borderRadius: "15px", fontSize: "12px", fontWeight: "bold" }}>{e.time}</span></div>
              <p style={{ color: "#00E5FF", margin: "5px 0" }}>{e.company}</p>
              <p style={{ color: "#cbd5e1", margin: 0 }}>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* PROJECTS */}
      <div id="projects" style={{ padding: "20px 5%" }}>
        <h2 style={{ fontSize: "28px",color:"white" }}>🚀 My Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", marginTop: "15px" }}>
          {projects.length === 0 ? <p style={{ color: "#94a3b8" }}>Backend se projects load ho rahe hain... Agar na aayen to Backend check karo.</p> : projects.map(p => (
            <div key={p._id} style={card}>
              <div style={{ background: "linear-gradient(135deg,#00E5FF33,#7C3AED33)", height: "120px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px" }}>💻</div>
              <h3>{p.title}</h3>
              <p style={{ color: "#cbd5e1" }}>{p.description}</p>
              <a href={p.githubLink} target="_blank" rel="noreferrer" style={{ color: "white", marginRight: "15px", textDecoration: "underline" }}>GitHub ↗</a>
              <a href={p.liveLink} target="_blank" rel="noreferrer" style={{ color: "#00E5FF", textDecoration: "underline" }}>Live Demo </a>
            </div>
          ))}
        </div>
      </div>

      {/* CONTACT */}
      <div id="contact" style={{ padding: "40px 5%" }}>
        <div style={{ ...card, textAlign: "center", background: "linear-gradient(135deg,#0EA5E9, #7C3AED)", border: "none" }}>
          <h2 style={{ fontSize: "32px", margin: "0 0 10px" }}>Lets Build Something Great!</h2>
          <p>Tell me about your projects, I will reply within 24 hours.</p>
         <form onSubmit={async (e)=>{
  e.preventDefault();
  const f = new FormData(e.target);
  const res = await fetch("https://my-portfolio-eight-tawny-92.vercel.app/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: f.get("name"), phone: f.get("phone"), msg: f.get("msg") })
  });
  if(res.ok){ alert("Thanks, your message reached me successfully. I will give you reply soon."); e.target.reset(); }
}} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "450px", margin: "20px auto 0" }}>
  <input name="name" placeholder="Your Name" required style={{ padding: "12px", borderRadius: "10px", border: "none" }} />
  <input name="phone" placeholder="Phone / WhatsApp" style={{ padding: "12px", borderRadius: "10px", border: "none" }} />
  <textarea name="msg" placeholder="What website do you want me to build?" required rows="3" style={{ padding: "12px", borderRadius: "10px", border: "none" }}></textarea>
  <button style={{ background: "black", color: "white", padding: "13px", borderRadius: "10px", border: "none", fontWeight: "bold", cursor: "pointer" }}>Send Message →</button>
</form>
        </div>
        <p style={{ textAlign: "center", color: "#64748b", marginTop: "25px" }}>© 2026 Muhammad Muslim - MERN Developer | Peshawar, Pakistan</p>
      </div>
    </div>
  );
}

export default App;