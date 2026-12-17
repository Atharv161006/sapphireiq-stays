CREATE TABLE `bookings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`listingId` int NOT NULL,
	`guestId` int NOT NULL,
	`checkIn` date NOT NULL,
	`checkOut` date NOT NULL,
	`guestCount` int NOT NULL,
	`nights` int NOT NULL,
	`subtotal` int NOT NULL,
	`serviceFee` int NOT NULL,
	`total` int NOT NULL,
	`status` enum('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'confirmed',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bookings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `listings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`hostId` int NOT NULL,
	`title` varchar(160) NOT NULL,
	`slug` varchar(180) NOT NULL,
	`description` text NOT NULL,
	`location` varchar(180) NOT NULL,
	`region` enum('coast','forest','city') NOT NULL,
	`type` enum('Villa','Cabin','Apartment','Guesthouse','Bungalow','Chalet') NOT NULL,
	`imageUrl` varchar(500) NOT NULL,
	`pricePerNight` int NOT NULL,
	`maxGuests` int NOT NULL,
	`bedrooms` int NOT NULL,
	`beds` int NOT NULL,
	`bathrooms` int NOT NULL,
	`amenities` text NOT NULL,
	`rating` decimal(3,2) NOT NULL DEFAULT '0.00',
	`reviewCount` int NOT NULL DEFAULT 0,
	`latitude` decimal(10,7),
	`longitude` decimal(10,7),
	`isPublished` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `listings_id` PRIMARY KEY(`id`),
	CONSTRAINT `listings_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `reviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`listingId` int NOT NULL,
	`guestId` int NOT NULL,
	`bookingId` int NOT NULL,
	`rating` int NOT NULL,
	`comment` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `reviews_id` PRIMARY KEY(`id`),
	CONSTRAINT `reviews_bookingId_unique` UNIQUE(`bookingId`)
);
--> statement-breakpoint
CREATE INDEX `bookings_listing_dates_idx` ON `bookings` (`listingId`,`checkIn`,`checkOut`);--> statement-breakpoint
CREATE INDEX `bookings_guest_idx` ON `bookings` (`guestId`);--> statement-breakpoint
CREATE INDEX `listings_host_idx` ON `listings` (`hostId`);--> statement-breakpoint
CREATE INDEX `listings_region_idx` ON `listings` (`region`);--> statement-breakpoint
CREATE INDEX `listings_published_idx` ON `listings` (`isPublished`);--> statement-breakpoint
CREATE INDEX `reviews_listing_idx` ON `reviews` (`listingId`);--> statement-breakpoint
CREATE INDEX `reviews_guest_idx` ON `reviews` (`guestId`);