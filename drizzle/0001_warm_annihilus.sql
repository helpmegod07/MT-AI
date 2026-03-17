CREATE TABLE `ai_interactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`inputText` text NOT NULL,
	`inputType` enum('text','voice','command') NOT NULL DEFAULT 'text',
	`aiResponse` text,
	`emotion` varchar(50) DEFAULT 'idle',
	`confidence` decimal(3,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ai_interactions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `code_files` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`repoName` varchar(255) NOT NULL,
	`filePath` varchar(512) NOT NULL,
	`content` text,
	`language` varchar(50),
	`fileSize` int,
	`sha` varchar(40),
	`lastModified` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `code_files_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `commit_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`repoName` varchar(255) NOT NULL,
	`commitSha` varchar(40) NOT NULL,
	`message` text,
	`filesChanged` int,
	`additions` int,
	`deletions` int,
	`status` enum('pending','success','failed') DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `commit_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `error_patterns` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`errorType` varchar(100) NOT NULL,
	`pattern` text NOT NULL,
	`frequency` int DEFAULT 1,
	`resolution` text,
	`successRate` decimal(3,2) DEFAULT '0.00',
	`lastOccurred` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `error_patterns_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `execution_results` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`codeFileId` int,
	`status` enum('success','error','timeout','syntax_error') NOT NULL,
	`output` text,
	`errorMessage` text,
	`errorType` varchar(100),
	`executionTime` int,
	`language` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `execution_results_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `github_credentials` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`patToken` text NOT NULL,
	`username` varchar(255),
	`isEncrypted` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `github_credentials_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `improvement_metrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`metricName` varchar(100) NOT NULL,
	`metricValue` decimal(10,4) NOT NULL,
	`previousValue` decimal(10,4),
	`percentageChange` decimal(5,2),
	`category` varchar(50),
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `improvement_metrics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `learning_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`eventType` enum('error','success','improvement','milestone','pattern_detected') NOT NULL,
	`description` text NOT NULL,
	`errorDetails` json,
	`resolution` text,
	`codeFileId` int,
	`severity` enum('low','medium','high','critical') DEFAULT 'medium',
	`tags` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `learning_events_id` PRIMARY KEY(`id`)
);
