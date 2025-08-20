-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 20, 2025 at 01:20 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `vacations_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `followers`
--

CREATE TABLE `followers` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `vacationId` int(11) NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `followers`
--

INSERT INTO `followers` (`id`, `userId`, `vacationId`, `createdAt`) VALUES
(1, 2, 1, '2025-07-27 17:35:02'),
(2, 2, 3, '2025-07-27 17:35:02'),
(3, 3, 1, '2025-07-27 17:35:02'),
(4, 3, 5, '2025-07-27 17:35:02'),
(7, 4, 4, '2025-07-27 17:35:02'),
(8, 4, 6, '2025-07-27 17:35:02'),
(10, 4, 2, '2025-07-28 17:57:41'),
(18, 5, 19, '2025-07-28 21:42:21'),
(24, 5, 18, '2025-07-28 21:43:36'),
(25, 5, 20, '2025-07-28 21:43:37'),
(26, 5, 21, '2025-07-28 21:43:38'),
(29, 6, 3, '2025-08-18 22:52:35'),
(30, 6, 10, '2025-08-18 22:52:41'),
(31, 6, 1, '2025-08-18 22:52:42'),
(32, 6, 6, '2025-08-18 22:52:43'),
(33, 6, 18, '2025-08-18 22:53:25'),
(34, 6, 19, '2025-08-18 22:53:26'),
(35, 7, 1, '2025-08-19 15:42:59'),
(36, 7, 10, '2025-08-19 15:43:04'),
(38, 7, 17, '2025-08-19 15:43:09');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `firstName` varchar(50) NOT NULL,
  `lastName` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `createdAt` timestamp NOT NULL DEFAULT current_timestamp(),
  `updatedAt` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `firstName`, `lastName`, `email`, `password`, `role`, `createdAt`, `updatedAt`) VALUES
(1, 'Admin', 'User', 'admin@test.com', '$2b$10$DyxeUkuNITSIU4/FhtZVkuGQvfdLU24csSAuL/6Isej/lD1ZU43Bi', 'admin', '2025-07-27 17:35:02', '2025-07-28 20:17:51'),
(2, 'John', 'Doe', 'john@test.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user', '2025-07-27 17:35:02', '2025-07-27 17:35:02'),
(3, 'Jane', 'Smith', 'jane@test.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user', '2025-07-27 17:35:02', '2025-07-27 17:35:02'),
(4, 'Mike', 'Johnson', 'mike@test.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user', '2025-07-27 17:35:02', '2025-07-27 17:35:02'),
(5, 'qayss', 'abu sneineh', 'qayss@test.com', '$2b$10$Qtyuclper3deUUYERY60HOdRno.j.PAvbfCMpPb3SvThHtl3k9mbW', 'user', '2025-07-28 19:05:34', '2025-07-28 19:05:34'),
(6, 'dov', 'dov', 'dov@test.com', '$2b$10$u0RfRJAs3/HTFRdfdAl8d.75y9eiMYFz6gxoHmVCBEH2IFxaI5DxS', 'user', '2025-08-18 22:51:42', '2025-08-18 22:51:42'),
(7, 'avi', 'peter', 'avi@test.com', '$2b$10$.g6.EerKBs8PqoHpwub75OnpciHiIp4NUWxbTt8VBdabjYrrtJZkO', 'user', '2025-08-19 15:42:22', '2025-08-19 15:42:22');

-- --------------------------------------------------------

--
-- Table structure for table `vacations`
--

CREATE TABLE `vacations` (
  `id` int(11) NOT NULL,
  `destination` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `startDate` date NOT NULL,
  `endDate` date NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `imageFileName` varchar(255) NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT current_timestamp(),
  `updatedAt` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `vacations`
--

INSERT INTO `vacations` (`id`, `destination`, `description`, `startDate`, `endDate`, `price`, `imageFileName`, `createdAt`, `updatedAt`) VALUES
(1, 'Jerusalem', 'Step into the heart of the Holy Land – Jerusalem, one of the most sacred and awe-inspiring cities in the world. ', '2025-06-12', '2025-06-19', 2500.00, '1753731147429-jerusalem.jpg', '2025-07-27 17:35:02', '2025-07-28 21:25:24'),
(2, 'Dead Sea', 'Visit one of the world’s most extraordinary natural wonders – the Dead Sea, the lowest point on Earth at 430 meters below sea level.', '2025-07-30', '2025-08-04', 1800.00, '1753721537964-Dead_Sea.jpeg', '2025-07-27 17:35:02', '2025-07-28 21:26:22'),
(3, 'Golan Heights  ', 'Stretching across the northeastern corner of the country, the Golan Heights is a region of dramatic landscapes, rich history, and hidden gems.', '2025-08-06', '2025-08-20', 3100.00, '1753723267419-Golan_Heights.jpg', '2025-07-27 17:35:02', '2025-07-28 22:19:28'),
(4, 'Haifa', 'Welcome to Haifa, a stunning coastal city built on the slopes of Mount Carmel, offering a perfect blend of natural beauty, multicultural harmony, and modern elegance.', '2025-07-28', '2025-08-03', 2800.00, '1753724821530-haifa.jpg.jpg', '2025-07-27 17:35:02', '2025-07-28 22:25:25'),
(5, 'Tiberias', 'Nestled along the western shores of the Sea of Galilee, Tiberias is a city rich in spiritual heritage, natural beauty, and warm hospitality. ', '2024-09-27', '2024-10-04', 2200.00, '1753731419363-tiberias.jpg', '2025-07-27 17:35:02', '2025-08-18 22:49:47'),
(6, 'Mount Hermon', 'Discover the majestic Mount Hermon, the highest peak in the region, rising to over 2,800 meters above sea level. Often crowned with snow in winter and lush greenery in summer.', '2024-11-11', '2024-11-18', 1900.00, '1753731535948-Mount_Hermon.jpg', '2025-07-27 17:35:02', '2025-08-19 15:37:32'),
(10, 'Tel_Aviv', 'Welcome to Tel Aviv, Israel’s vibrant coastal metropolis where ancient history meets modern innovation. Located along the sparkling Mediterranean shoreline.', '2025-02-25', '2025-03-04', 2400.00, '1753731182182-tel_aviv.jpg', '2025-07-27 17:35:02', '2025-07-28 21:24:44'),
(16, 'Caesarea', 'Discover the timeless beauty of Caesarea, a breathtaking ancient port city nestled along the Mediterranean coast. Once a thriving Roman metropolis built by Herod the Great in honor of Caesar Augustus, ', '2025-08-11', '2025-08-15', 1300.00, '1753734387348-Caesarea.jpg', '2025-07-28 20:24:27', '2025-07-28 21:26:07'),
(17, 'Eilat', 'Welcome to Eilat, Israel’s vibrant Red Sea resort city, where desert meets crystal-clear waters. Located at the southernmost point of the country,', '2025-09-11', '2025-09-16', 2800.00, '1753734886261-Eilat.jpg', '2025-07-28 20:34:46', '2025-07-28 21:26:34'),
(18, 'Jericho', 'Step into Jericho, a lush oasis in the heart of the desert and one of the oldest continuously inhabited cities on Earth.', '2025-10-21', '2025-10-26', 2000.00, '1753735035458-Jericho.jpg', '2025-07-28 20:37:15', '2025-07-28 21:27:08'),
(19, 'Akko (Acre)', 'Welcome to Akko, a magical coastal city where ancient walls, Crusader secrets, and vibrant markets come together in a breathtaking UNESCO World Heritage Site. ', '2025-10-21', '2025-10-27', 2300.00, '1753735240860-akko.jpg', '2025-07-28 20:40:40', '2025-07-28 21:27:20'),
(20, 'Tel Dan', 'Discover Tel Dan, a hidden gem in the far north, where lush nature meets ancient history. Nestled at the foot of Mount Hermon.', '2025-09-12', '2025-09-18', 1800.00, '1753735435534-Tel_Dan.jpeg', '2025-07-28 20:43:55', '2025-07-28 21:26:53'),
(21, 'Banias', 'Welcome to Banias Nature Reserve, one of the most breathtaking and spiritually rich places in the north. Located at the foot of Mount Hermon.', '2025-11-01', '2025-11-05', 1900.00, '1753735683030-banyyas.jpg', '2025-07-28 20:48:03', '2025-07-28 21:27:31'),
(22, '⭐ Bethlehem – The Birthplace of Hope', '\r\nStep into Bethlehem, the sacred city known around the world as the birthplace of Jesus Christ. Located just a few kilometers south of Jerusalem, Bethlehem is a powerful blend of faith, tradition, and rich cultural heritage', '2025-08-20', '2025-08-23', 2000.00, '1753741744252-bethlehem.jpg', '2025-07-28 22:29:04', '2025-07-28 22:34:55');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `followers`
--
ALTER TABLE `followers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_follow` (`userId`,`vacationId`),
  ADD KEY `vacationId` (`vacationId`),
  ADD KEY `idx_user_vacation` (`userId`,`vacationId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `vacations`
--
ALTER TABLE `vacations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_start_date` (`startDate`),
  ADD KEY `idx_end_date` (`endDate`),
  ADD KEY `idx_price` (`price`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `followers`
--
ALTER TABLE `followers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `vacations`
--
ALTER TABLE `vacations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `followers`
--
ALTER TABLE `followers`
  ADD CONSTRAINT `followers_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `followers_ibfk_2` FOREIGN KEY (`vacationId`) REFERENCES `vacations` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
