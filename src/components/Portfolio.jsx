import './Portfolio.css';
const projects = [
  { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' },
   { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' },
   { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' },
   { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' },
   { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' },
  { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' },
   { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' },
   { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' },
   { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' },
   { name: 'Shree Vishnu Vandan Residency', img: 'https://via.placeholder.com/400x250?text=Project+1' },
  { name: 'Vinay Realtors', img: 'https://via.placeholder.com/400x250?text=Project+2' },
  { name: 'Sai Vandan Complex', img: 'https://via.placeholder.com/400x250?text=Project+3' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+4' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+5' },
  { name: 'Anandi Gopal', img: 'https://via.placeholder.com/400x250?text=Project+6' }
  ,

  // Add more projects as needed
];

function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
      <h2>Our Projects</h2>
      <div className="portfolio-grid">
        {projects.map((project, idx) => (
          <div className="portfolio-item" key={idx}>
            <img src={project.img} alt={project.name} />
            <p>{project.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
