/*
  Warnings:

  - You are about to drop the column `commentId` on the `replycomment` table. All the data in the column will be lost.
  - Added the required column `comment` to the `ReplyComment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `replycomment` DROP FOREIGN KEY `ReplyComment_commentId_fkey`;

-- AlterTable
ALTER TABLE `replycomment` DROP COLUMN `commentId`,
    ADD COLUMN `comment` VARCHAR(191) NOT NULL;
