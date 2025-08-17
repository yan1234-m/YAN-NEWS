// script.js
console.log("JavaScript from external file");
alert("yan news");
<script>
  <script>
  // Hide preloader when page is fully loaded
  window.addEventListener('load', function() {
    document.getElementById('preloader').style.display = 'none';
  });

  // Fallback: hide after 3 seconds no matter what
  setTimeout(function() {
    document.getElementById('preloader').style.display = 'none';
  }, 3000);
</script>

<script>
  const resultsBtn = document.getElementById('resultsBtn');
  const resultsDropdown = document.getElementById('resultsDropdown');

  resultsBtn.addEventListener('click', function(e) {
    e.preventDefault(); // prevent jumping to top
    if (resultsDropdown.style.display === 'block') {
      resultsDropdown.style.display = 'none';
    } else {
      resultsDropdown.style.display = 'block';
    }
  });

  // Close dropdown if clicked outside
  document.addEventListener('click', function(event) {
    if (!resultsBtn.contains(event.target) && !resultsDropdown.contains(event.target)) {
      resultsDropdown.style.display = 'none';
    }
  });
</script>

