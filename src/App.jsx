import './App.css';

function App() {
  return (
    <div className="container">
      <header>
        <img src="/avatar.png" alt="Ảnh đại diện" />
        <h1>Chu Hành Cảnh Lục</h1>
        <p className="mssv">MSSV: 22130095</p>
        <p>Sinh viên ngành Công nghệ Vật lý Điện tử và Tin học</p>
      </header>

      <section>
        <h2>Giới thiệu</h2>
        <p>
          Tôi là Chu Hành Cảnh Lục, sinh viên khoá 2022.
          Trang web này được xây dựng bằng React (Vite) để phục vụ bài tập môn học
          và giới thiệu thông tin cá nhân.
        </p>
      </section>

      <section>
        <h2>Kỹ năng</h2>
        <ul>
          <li>HTML / CSS cơ bản</li>
          <li>JavaScript cơ bản</li>
          <li>React cơ bản</li>
        </ul>
      </section>

      <section>
        <h2>Liên hệ</h2>
        <p>Email: 22130095@student.hcmus.edu.vn</p>
      </section>
    </div>
  );
}

export default App;
