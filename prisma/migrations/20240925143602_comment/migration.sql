/*
  Warnings:

  - Added the required column `comment` to the `replyComment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `replycomment` ADD COLUMN `comment` VARCHAR(191) NOT NULL;
