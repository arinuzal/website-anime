/*
  Warnings:

  - You are about to drop the column `replyComment` on the `comment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `comment` DROP COLUMN `replyComment`;

-- CreateTable
CREATE TABLE `replyComment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NOT NULL,
    `comment` VARCHAR(191) NOT NULL,
    `replyComment` VARCHAR(191) NOT NULL,
    `anime_title` VARCHAR(191) NULL,
    `anime_mal_id` VARCHAR(191) NOT NULL,
    `user_email` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
