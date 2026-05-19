CREATE TABLE `ideaComparisons` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`ideaIds` json,
	`notes` text,
	`pdfUrl` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ideaComparisons_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ideaImprovements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ideaId` int NOT NULL,
	`originalIdea` text,
	`improvements` json,
	`refinedIdea` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ideaImprovements_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ideas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`problem` text,
	`solution` text,
	`targetMarket` text,
	`usp` text,
	`industry` varchar(100),
	`budget` varchar(50),
	`skillLevel` varchar(50),
	`audience` text,
	`demandScore` decimal(5,2),
	`competitionScore` decimal(5,2),
	`riskScore` decimal(5,2),
	`trendData` json,
	`isSaved` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ideas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `monetizationModels` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ideaId` int NOT NULL,
	`modelType` varchar(50) NOT NULL,
	`description` text,
	`estimatedRevenue` decimal(12,2),
	`implementationComplexity` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `monetizationModels_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `nicheOpportunities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`industry` varchar(100) NOT NULL,
	`audience` text,
	`nicheName` varchar(255) NOT NULL,
	`description` text,
	`competitionLevel` varchar(50),
	`opportunityScore` decimal(5,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `nicheOpportunities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `trendCache` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ideaId` int NOT NULL,
	`keyword` varchar(255) NOT NULL,
	`trendScore` decimal(5,2),
	`risingQueries` json,
	`interestOverTime` json,
	`fetchedAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp,
	CONSTRAINT `trendCache_id` PRIMARY KEY(`id`)
);
