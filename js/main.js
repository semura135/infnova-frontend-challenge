document.addEventListener("DOMContentLoaded", function () {
  fetchCourses();
});

let allCourses = [];

const courseImages = [
  "assets/web.jpg",
  "assets/machine.jpg",
  "assets/ux.jpg",
  "assets/cloud.jpg",
  "assets/mobile.jpg",
  "assets/cyber.jpg",
  "assets/data.jpg",
  "assets/block.jpg",
];

const searchInput = document.querySelector(".search-input");
const filterSelects = document.querySelectorAll(".filter-select");
const categorySelect = filterSelects[0];
const sortSelect = filterSelects[1];
const courseCountText = document.querySelector(".showcourse");

async function fetchCourses() {
  const container = document.getElementById("coursesContainer");
  container.innerHTML = "<p class='loading'>Loading courses...</p>";

  try {
    const response = await fetch(
      "https://infnova-course-api.vercel.app/api/courses",
    );
    const courses = await response.json();

    allCourses = courses;
    renderCourses(allCourses);
    updateCourseCount(allCourses.length);
  } catch (error) {
    container.innerHTML =
      "<p class='error'>Failed to load courses. <button onclick='fetchCourses()'>Retry</button></p>";
    console.error("Error:", error);
  }
}

function renderCourses(courses) {
  const container = document.getElementById("coursesContainer");
  container.innerHTML = "";

  if (courses.length === 0) {
    container.innerHTML = "<p>No courses found.</p>";
    return;
  }

  courses.forEach(function (course) {
    const imageIndex = (course.id - 1) % courseImages.length;

    const card = document.createElement("article");
    card.classList.add("course-card");

    card.innerHTML = `
            <div class="image-wrapper">
                <img src="${courseImages[imageIndex]}" class="courseimage" alt="Course">
                <span class="level ${course.level.toLowerCase()}">${course.level}</span>
            </div>

            <div class="description">
                <p class="field">${course.category || "TECH"}</p>
                <p class="coursename">${course.title}</p>
                <p class="instructor">Instructor: ${course.instructor || "Unknown"}</p>
                <hr>
                <div class="icons">
                    <div class="grey">
                        <div class="time">
                            <img src="assets/clock.png" alt="Clock">
                            <p>${course.duration || "N/A"}</p>
                        </div>
                        <div class="people">
                            <img src="assets/people.jpg" alt="Students">
                            <p>${course.students || "0"}</p>
                        </div>
                    </div>
                    <div class="rate">
                        <img src="assets/star.jpg" alt="Rating">
                        <p>${course.rating || "4.5"}</p>
                    </div>
                </div>
            </div>
        `;

    card.addEventListener("click", function () {
      window.location.href = `course.html?id=${course.id}`;
    });

    container.appendChild(card);
  });
}

function filterAndSortCourses() {
  let filtered = [...allCourses];

  const searchValue = searchInput.value.toLowerCase();
  if (searchValue) {
    filtered = filtered.filter(
      (course) =>
        course.title.toLowerCase().includes(searchValue) ||
        (course.instructor &&
          course.instructor.toLowerCase().includes(searchValue)),
    );
  }

  const categoryValue = categorySelect.value.toLowerCase();
  if (categoryValue) {
    filtered = filtered.filter(
      (course) =>
        course.category &&
        course.category.toLowerCase().includes(categoryValue),
    );
  }

  const sortValue = sortSelect.value;

  if (sortValue === "popular") {
    filtered.sort((a, b) => (b.students || 0) - (a.students || 0));
  }

  if (sortValue === "rating") {
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  renderCourses(filtered);
  updateCourseCount(filtered.length);
}

function updateCourseCount(filteredLength) {
  courseCountText.innerHTML = `
        Showing <strong>${filteredLength}</strong> of <strong>${allCourses.length}</strong> courses
    `;
}

searchInput.addEventListener("input", filterAndSortCourses);
categorySelect.addEventListener("change", filterAndSortCourses);
sortSelect.addEventListener("change", filterAndSortCourses);
