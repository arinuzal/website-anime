/*
  Warnings:

  - You are about to drop the column `reply_comment` on the `comment` table. All the data in the column will be lost.
  - Added the required column `replyComment` to the `Comment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `comment` DROP COLUMN `reply_comment`,
    ADD COLUMN `replyComment` VARCHAR(191) NOT NULL;
