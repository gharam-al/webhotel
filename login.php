<?php
// استيراد ملف الاتصال بقاعدة البيانات
include 'db_connection.php';

$error_message = '';

// التحقق من إرسال نموذج تسجيل الدخول
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $password = $_POST['password'];

    // استعلام للتحقق من صحة بيانات المستخدم
    $sql = "SELECT * FROM users WHERE username='$username' AND password='$password'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        // تسجيل الدخول ناجح - تحويل المستخدم إلى صفحة أخرى
        header("Location: dashboard.php");
        exit;
    } else {
        $error_message = "Invalid username or password";
    }
}
?>


<!DOCTYPE html>
<html lang="en">

<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Login - Pullman Luxury Hotel</title>
	<link rel="stylesheet" href="./styles/home-style.css">
	<link rel="stylesheet" href="./styles/login-style.css">
	<link rel="stylesheet" href="./styles/public-styles.css">
	<link rel="stylesheet" href="./styles/header-style.css">
	<link rel='stylesheet' href='https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css'>
	<link rel='stylesheet' href='https://cdn-uicons.flaticon.com/2.6.0/uicons-brands/css/uicons-brands.css'>
</head>

<body>
    <header>
        <div class="navbar">
            <a class="logo" href="index.html">Pullman</a>
            <nav>
                <ul>
                    <li><a href="rooms.html">Rooms</a></li> <!-- رابط لصفحة الغرف -->
                    <li><a href="events.html">Events</a></li> <!-- رابط لصفحة الفعاليات -->
                    <li><a href="restaurant-reservation.html">Dining & Drinks</a></li>
                </ul>
            </nav>
            <div class="icons">
                <div class="search">
                    <i class="fi fi-rr-search"></i>
                    <input class="custom-input" type="text" placeholder="search..." />
                </div>
                <a class="no-decorations" href="login.html">
                    <i class="fi fi-rr-user"></i>
                </a>
            </div>
        </div>
    </header>

	<main>
        <h2>Login</h2>

        <?php
        // عرض رسالة الخطأ إذا كانت بيانات الدخول غير صحيحة
        if (!empty($error_message)) {
            echo "<p style='color:red;'>$error_message</p>";
        }
        ?>


	<section class="welcome">
		<div class="filter">
			
			<div class="white-bar">

				<form class="form">

					<div class="radio-input">
						<label>
						<input class="select-type" type="radio" id="value-1"  name="value-radio-signing" value="employee">
						<span>Employee</span>
						</label>
						<label>
						  <input class="select-type" type="radio" id="value-2" name="value-radio-signing" value="sign_up">
						<span>Sign up</span>
						</label>
						<label>
						  <input checked class="select-type" type="radio" id="value-3" name="value-radio-signing" value="sign_in">
						<span>Sign in</span>
						</label>
						<span class="selection"></span>
					  </div>


					<div class="flex-column with-sign-up-block">
						<label>Name </label>
					</div>
					<div class="inputForm with-sign-up-flex">
						<i class="fi fi-rr-id-card-clip-alt"></i>
						<input placeholder="Enter your Name" class="input" type="text">
					</div>
					<div class="flex-column">
						<label>Email </label>
					</div>
					<div class="inputForm">
						<i class="fi fi-rr-at"></i>
						<input placeholder="Enter your Email" class="input" type="text">
					</div>

					<div class="flex-column">
						<label>Password </label>
					</div>
					<div class="inputForm">
						<i class="fi fi-rr-lock"></i>
						<input placeholder="Enter your Password" class="input" type="password">
					</div>

					<div class="flex-row">
						<div>
							<input type="radio">
							<label>Remember me </label>
						</div>
						<a class="span with-sign-in" href="forgot-password.html">Forgot password?</a>
					</div>
					<a href="employee-panel.html" class="button-submit">Sign In</a>
					<p class="p line not-employee-block">Or With</p>

					<div class="flex-row not-employee-flex">
						<button class="btn google">
							<i class="fi fi-brands-google"></i>
							Google

						</button>
						<button class="btn apple">
							<i class="fi fi-brands-apple"></i>

							Apple

						</button>
					</div>
				</form>
			</div>
		</div>
	</section>
	<script src="./script.js"></script>
	</main>
</body>

</html>