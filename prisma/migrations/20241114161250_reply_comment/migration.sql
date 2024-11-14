/*
  Warnings:

  - You are about to drop the `replycomment` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `replycomment`;

-- CreateTable
CREATE TABLE `replyComment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NOT NULL,
    `replyComment` VARCHAR(191) NOT NULL,
    `anime_title` VARCHAR(191) NULL,
    `anime_mal_id` VARCHAR(191) NOT NULL,
    `user_email` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `comment` VARCHAR(191) NOT NULL,
    `commentId` INTEGER NOT NULL,

    INDEX `ReplyComment_commentId_fkey`(`commentId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
