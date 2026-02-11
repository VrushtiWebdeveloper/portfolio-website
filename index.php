<?php
$page_title = "Home - Vrushti Chaudhary | Web Developer";
require_once 'config.php';
require_once 'includes/header.php';
?>
<!-- Hero Section -->
<section class="hero-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6">
                <div class="hero-content animate__animated animate__fadeInUp">
                    <h4 class="text-primary">Hello, I'm</h4>
                    <h1 class="display-4 fw-bold">Vrushti Chaudhary</h1>
                    <h2 class="h3 mb-4">Web Developer <span class="typing-text"></span></h2>
                    <p class="lead mb-4">Motivated web development fresher with hands-on knowledge of frontend and basic backend technologies. Seeking an entry-level opportunity to apply my skills and contribute to developing responsive and user-friendly web applications.</p>
                    <div class="hero-btns">
                        <a href="contact.php" class="btn btn-primary btn-lg me-3">Hire Me</a>
                        <a href="projects.php" class="btn btn-outline-primary btn-lg">View Projects</a>
                    </div>
                    <div class="contact-info mt-4">
                        <p style="color: black;"><i class="fas fa-phone me-2"></i> +91 9099524528</p>
                        <p style="color: black;"><i class="fas fa-envelope me-2"></i> vrushti236@gmail.com</p>
                        <p style="color: black;"><i class="fas fa-map-marker-alt me-2"></i> Palanpur, Gujarat, India</p>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="hero-image animate__animated animate__fadeIn">
                    <div class="image-container">
                        <?php
                        $profilePhotos = ['profile.jpg', 'photo.jpg', 'image.jpg', 'picture.jpg'];
                        $foundPhoto = false;
                        
                        foreach($profilePhotos as $photo) {
                            $photoPath = 'uploads/' . $photo;
                            if(file_exists($photoPath)) {
                                echo '<img src="' . $photoPath . '" alt="Vrushti Chaudhary" class="profile-photo" id="profilePhoto">';
                                $foundPhoto = true;
                                break;
                            }
                        }
                        
                        if(!$foundPhoto) {
                            echo '<div class="profile-placeholder">';
                            echo '<i class="fas fa-user"></i>';
                            echo '<small>Add your photo in admin panel</small>';
                            echo '</div>';
                        }
                        ?>
                        <div class="floating-elements">
                            <div class="floating-element html"><i class="fab fa-html5"></i></div>
                            <div class="floating-element css"><i class="fab fa-css3-alt"></i></div>
                            <div class="floating-element js"><i class="fab fa-js-square"></i></div>
                            <div class="floating-element php"><i class="fab fa-php"></i></div>
                            <div class="floating-element bootstrap"><i class="fab fa-bootstrap"></i></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Quick Links Section -->
<section class="section-padding bg-light">
    <div class="container">
        <div class="section-title text-center mb-5">
            <h2 class="display-5 fw-bold">Explore My Portfolio</h2>
            <p class="text-muted">Navigate through different sections to know more about me</p>
        </div>
        <div class="row">
            <div class="col-lg-4 col-md-6 mb-4">
                <a href="about.php" class="card-link">
                    <div class="quick-link-card animate__animated animate__fadeInUp">
                        <div class="quick-link-icon">
                            <i class="fas fa-user"></i>
                        </div>
                        <h3>About Me</h3>
                        <p>Learn more about my background, experience, and personal details</p>
                        <span class="quick-link-arrow"><i class="fas fa-arrow-right"></i></span>
                    </div>
                </a>
            </div>
            <div class="col-lg-4 col-md-6 mb-4">
                <a href="skills.php" class="card-link">
                    <div class="quick-link-card animate__animated animate__fadeInUp" style="animation-delay: 0.1s;">
                        <div class="quick-link-icon">
                            <i class="fas fa-code"></i>
                        </div>
                        <h3>My Skills</h3>
                        <p>View my technical skills and proficiency in various technologies</p>
                        <span class="quick-link-arrow"><i class="fas fa-arrow-right"></i></span>
                    </div>
                </a>
            </div>
            <div class="col-lg-4 col-md-6 mb-4">
                <a href="projects.php" class="card-link">
                    <div class="quick-link-card animate__animated animate__fadeInUp" style="animation-delay: 0.2s;">
                        <div class="quick-link-icon">
                            <i class="fas fa-briefcase"></i>
                        </div>
                        <h3>Projects</h3>
                        <p>Check out my completed projects with live demo links</p>
                        <span class="quick-link-arrow"><i class="fas fa-arrow-right"></i></span>
                    </div>
                </a>
            </div>
        </div>
    </div>
</section>

<!-- Latest Projects Preview -->
<section class="section-padding">
    <div class="container">
        <div class="section-title text-center mb-5">
            <h2 class="display-5 fw-bold">Latest Projects</h2>
            <p class="text-muted">Preview of my recent work</p>
        </div>
        <div class="row">
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="project-card-preview">
                    <div class="project-preview-icon">
                        <i class="fas fa-briefcase"></i>
                    </div>
                    <h3>Portfolio Website</h3>
                    <p>Complete portfolio website with multi-page navigation</p>
                    <a href="projects.php" class="btn btn-sm btn-outline-primary">View Details</a>
                </div>
            </div>
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="project-card-preview">
                    <div class="project-preview-icon">
                        <i class="fas fa-user-graduate"></i>
                    </div>
                    <h3>Student Management</h3>
                    <p>CRUD system for managing student records</p>
                    <a href="projects.php" class="btn btn-sm btn-outline-primary">View Details</a>
                </div>
            </div>
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="project-card-preview">
                    <div class="project-preview-icon">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <h3>Contact Form</h3>
                    <p>Functional contact form with database integration</p>
                    <a href="projects.php" class="btn btn-sm btn-outline-primary">View Details</a>
                </div>
            </div>
        </div>
        <div class="text-center mt-4">
            <a href="projects.php" class="btn btn-primary">View All Projects</a>
        </div>
    </div>
</section>
<?php require_once 'includes/footer.php'; ?>