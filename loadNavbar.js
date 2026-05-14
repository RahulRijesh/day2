document.addEventListener('DOMContentLoaded', function() {
  const navbarContainer = document.getElementById('navbar-container');
  
  if (navbarContainer) {
    fetch('navbar.html')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load navbar');
        }
        return response.text();
      })
      .then(data => {
        navbarContainer.innerHTML = data;
      })
      .catch(error => {
        console.error('Error loading navbar:', error);
        // Fallback: insert navbar directly if fetch fails
        navbarContainer.innerHTML = `<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="Home.html">Kerala Tourism</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item">
          <a class="nav-link" href="Home.html">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="kerala.html">Kerala</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="districts.html">Districts</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="project.html">Gallery</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="contact.html">Contact</a>
        </li>
      </ul>
    </div>
  </div>
</nav>`;
      });
  }
});
