/*
  Warnings:

  - Added the required column `replyComment` to the `Comment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `comment` ADD COLUMN `replyComment` VARCHAR(191) NOT NULL;
