/*
  Warnings:

  - You are about to drop the column `comment` on the `replycomment` table. All the data in the column will be lost.
  - Added the required column `commentId` to the `ReplyComment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `replycomment` DROP COLUMN `comment`,
    ADD COLUMN `commentId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `ReplyComment` ADD CONSTRAINT `ReplyComment_commentId_fkey` FOREIGN KEY (`commentId`) REFERENCES `Comment`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
