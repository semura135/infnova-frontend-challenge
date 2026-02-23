document.addEventListener("DOMContentLoaded", function () {
  fetchCourseDetails();
});

const courseImages = {
  1: "assets/web.jpg",
  2: "assets/machine.jpg",
  3: "assets/ux.jpg",
  4: "assets/cloud.jpg",
  5: "assets/mobile.jpg",
  6: "assets/cyber.jpg",
  7: "assets/data.jpg",
  8: "assets/block.jpg",
};

async function fetchCourseDetails() {
  const container = document.getElementById("courseDetail");

  container.innerHTML = "<p>Loading course details...</p>";

  try {
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get("id");

    if (!courseId) {
      container.innerHTML = "<p>No course ID found in URL.</p>";
      return;
    }

    const response = await fetch(
      `https://infnova-course-api.vercel.app/api/courses/${courseId}`,
    );

    if (!response.ok) {
      container.innerHTML = "<p>Course not found.</p>";
      return;
    }

    const course = await response.json();

    if (!course || !course.id) {
      container.innerHTML = "<p>Course not found.</p>";
      return;
    }

    renderCourseDetail(course);
  } catch (error) {
    container.innerHTML = "<p>Failed to load course details.</p>";
    console.error("Error:", error);
  }
}

function renderCourseDetail(course) {
  const container = document.getElementById("courseDetail");

  const imageSrc = courseImages[course.id] || "assets/cloud.jpg";

  container.innerHTML = `
        <p class="back"><img src="assets/back.jpg"> &nbsp;<a href="index.html">Back to Courses</a></p>

        <section class="coursetitle">
            <div>
                <p id="cloudcomputing">${course.category || "TECH"}</p> 
                <h2 style="font-weight: 300; font-size: 26px;">${course.title}</h2>
                <p id="desc">${course.description || "No description available."}</p>
                <p>
                    <img src="assets/instructor.jpg" class="icon2">&nbsp;Instructor: ${course.instructor || "Unknown"}&nbsp;   
                    <img src="assets/clock2.jpg" class="icon2">&nbsp;${course.duration || "N/A"}&nbsp;   
                    <img src="assets/people2.jpg" class="icon2">&nbsp;${course.students || "0"} enrolled&nbsp;  
                    <img src="assets/star2.jpg" class="icon2">&nbsp;${course.rating || "4.5"} rating
                </p>
                <button>${course.level || "Beginner Level"}</button>
            </div>
            <img src="${imageSrc}" class="imgcloud">
        </section>

        <section class="coursedetail">
            <div class="aboutcourse">
                <div class="course learn">
                    <p><img src="assets/learn.jpg">&nbsp; What you'll Learn</p>
                    <div class="list">
                        <div>
                            <ul>
                                ${(
                                  course.learn || [
                                    "Skill 1",
                                    "Skill 2",
                                    "Skill 3",
                                  ]
                                )
                                  .map(
                                    (skill) =>
                                      `<li><img src="assets/tick.jpg">&nbsp;${skill}</li>`,
                                  )
                                  .join("")}
                            </ul>
                        </div>
                    </div>
                </div>   

                <div class="course desc">
                    <h4>Course Description</h4>
                    <p>${course.description || "No description available."}</p>
                </div>

                <div class="course inst">
                    <h4>Your Instructor</h4>
                    <div class="instructor">
                        <div class="sg">${course.instructor ? course.instructor[0] : "?"}</div>
                        <div>
                            <h4>${course.instructor || "Unknown"}</h4>
                            <p>${course.instructorBio || "Instructor bio not available."}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="enroll">
                <h2 style="font-weight: 300; font-size: 24px;">Enroll Today</h2>
                <p>Join ${course.students || "0"} students already enrolled</p>
                <button type="button" class="btnenroll">Enroll Now</button>
                <button type="button" class="btnwish">Add to Wishlist</button>
                <hr>
                <h4>This course includes: </h4>
                <ul>
                    <li><img src="assets/tick.jpg">&nbsp; ${course.duration || "N/A"} of content</li>
                    <li><img src="assets/tick.jpg">&nbsp; Lifetime access</li>
                    <li><img src="assets/tick.jpg">&nbsp; Certificate of completion</li>
                    <li><img src="assets/tick.jpg">&nbsp; Access on mobile and desktop</li>
                    <li><img src="assets/tick.jpg">&nbsp; Downloadable resources</li>
                </ul>
            </div>
        </section>
    `;
}
