/*
  Warnings:

  - You are about to drop the `replycomment` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `reply_comment` to the `Comment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `comment` ADD COLUMN `reply_comment` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `replycomment`;
