export default function Footer() {
  return (
    <footer className="card" style={{ textAlign: 'center', fontSize: '0.9rem' }}>
      &copy; {new Date().getFullYear()} Wipro TalentNext — Student Management System
    </footer>
  );
}