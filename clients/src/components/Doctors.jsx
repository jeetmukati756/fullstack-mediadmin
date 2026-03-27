import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
const doctors = [
  {
    name: "Dr. Saraswati Gupta",
    degree: "MBBS, MS (Obstetrics & Gynecology)",
    desc: "Expert in childbirth, infertility, and comprehensive women’s healthcare."
  },
  {
    name: "Dr. Pankaj Gupta",
    degree: "MBBS, DA, FIPM",
    desc: "Pain management specialist and anesthesiologist."
  },
  {
    name: "Dr. Mayank Patidar",
    degree: "MD (Internal Medicine)",
    desc: "Treats chronic and acute medical conditions."
  },
  {
    name: "Dr. Rohan Jain",
    degree: "MBBS, MS (General & Laparoscopic Surgery)",
    desc: "Specialist in minimally invasive surgeries."
  },
  {
    name: "Dr. Avdhesh Swarnakar",
    degree: "MBBS, MS (Orthopaedics)",
    desc: "Expert in bone and joint disorders."
  },
  {
    name: "Dr. Madansingh Solanki",
    degree: "MD (Internal Medicine)",
    desc: "Focus on lifestyle and chronic diseases."
  },
  {
    name: "Dr. Rakesh Dawar",
    degree: "MBBS, MS (General Surgery)",
    desc: "Experienced laparoscopic surgeon."
  },
  {
    name: "Dr. Manoj Gurjar",
    degree: "MBBS, MS (General Surgery)",
    desc: "Skilled in trauma and emergency surgeries."
  },
  {
    name: "Dr. Rajneesh Patidar",
    degree: "MD (Internal Medicine)",
    desc: "Adult medicine and diagnostics expert."
  },
  {
    name: "Dr. Chandan Swarnakar",
    degree: "MBBS, MS (Gynecology)",
    desc: "Specialist in pregnancy and maternity care."
  },
  {
    name: "Dr. Aajam Sheikh",
    degree: "BDS, MDS (Oral & Dental Surgery)",
    desc: "Oral and dental surgery specialist."
  },
  {
    name: "Dr. Amit Naiek",
    degree: "MD (Internal Medicine)",
    desc: "Focused on chronic condition management."
  },
  {
    name: "Dr. Chandrakanta Gupta",
    degree: "MBBS, MS (Gynecology)",
    desc: "Comprehensive women’s healthcare expert."
  },
  {
    name: "Dr. Sweta Solanki",
    degree: "MBBS, MS (Gynecology)",
    desc: "Compassionate prenatal and gynecology care."
  },
  {
    name: "Dr. Nitin Rawat",
    degree: "MD (Internal Medicine)",
    desc: "Specialist in diabetes & hypertension."
  },
  {
    name: "Dr. Ajeet Solanki",
    degree: "MD (Pediatrics)",
    desc: "Child and neonatal health specialist."
  },
  {
    name: "Dr. Nishu Jain",
    degree: "MBBS, MS (Gynecology)",
    desc: "Expert in reproductive health treatments."
  }
];

const Doctors = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isUltraSmall = width <= 245;

  const dynamicPadding =
    width <= 200
      ? "15px"
      : width <= 350
      ? "20px"
      : "30px";

  return (
    <div style={styles.wrapper}>
<Helmet>
  <title>Our Doctors | Best Medical Specialists</title>
  <meta 
    name="description" 
    content="Meet our experienced doctors including gynecologists, surgeons, physicians, and specialists dedicated to quality healthcare." 
  />
  <meta 
    name="keywords" 
    content="doctors, gynecologist, surgeon, physician, hospital doctors, medical staff" 
  />
</Helmet>
      <section
        style={{
          ...styles.hero,
          padding: isUltraSmall ? "70px 10px" : "100px 20px",
        }}
      >
        <h1
          style={{
            ...styles.heroTitle,
            fontSize: isUltraSmall ? "20px" : "2.8rem",
          }}
        >
          Meet Our Expert Medical Staff
        </h1>

        <p
          style={{
            ...styles.heroSubtitle,
            fontSize: isUltraSmall ? "12px" : "1.1rem",
          }}
        >
          Highly qualified professionals dedicated to your health and well-being
        </p>
      </section>

      <section style={styles.section}>
        <div
          style={{
            ...styles.grid,
            gridTemplateColumns:
              width > 992
                ? "repeat(3, 1fr)"
                : width > 600
                ? "repeat(2, 1fr)"
                : "1fr",
          }}
        >
          {doctors.map((doc, index) => (
            <div
  key={index}
  style={{
    ...styles.card,
    padding: dynamicPadding,
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
    e.currentTarget.style.boxShadow =
      "0 20px 50px rgba(37,99,235,0.25)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "none";
    e.currentTarget.style.boxShadow =
      "0 10px 30px rgba(0,0,0,0.08)";
  }}
>
              <h3 style={styles.name}>{doc.name}</h3>
              <p style={styles.degree}>{doc.degree}</p>
              <p style={styles.desc}>{doc.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

const styles = {
  wrapper: {
    fontFamily: "Poppins, sans-serif",
    background: "linear-gradient(135deg, #eef2ff, #f8fafc)",
    overflowX: "hidden",
  },

  hero: {
    textAlign: "center",
    background:
      "linear-gradient(135deg, #1e3a8a, #2563eb, #3b82f6)",
    color: "#fff",
    wordBreak: "break-word",
    position: "relative",
    overflow: "hidden",
  },

  heroTitle: {
    fontWeight: "800",
    lineHeight: "1.2",
    letterSpacing: "0.5px",
  },

  heroSubtitle: {
    marginTop: "15px",
    opacity: 0.9,
  },

  section: {
    padding: "80px 20px",
    maxWidth: "1300px",
    margin: "auto",
  },

  grid: {
    display: "grid",
    gap: "30px",
  },

  card: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(16px)",
    borderRadius: "22px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    transition: "all 0.35s ease",
    overflow: "hidden",
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.4)",
  },

  name: {
    fontSize: "1.2rem",
    fontWeight: "700",
    marginBottom: "8px",
    color: "#0f172a",
  },

  degree: {
    fontSize: "0.85rem",
    color: "#2563eb",
    marginBottom: "12px",
    fontWeight: "600",
  },

  desc: {
    fontSize: "0.9rem",
    color: "#475569",
    lineHeight: "1.6",
  }
};

export default Doctors;