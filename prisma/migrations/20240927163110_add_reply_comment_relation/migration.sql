/*
  Warnings:

  - Added the required column `commentId` to the `ReplyComment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `replycomment` ADD COLUMN `commentId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `ReplyComment` ADD CONSTRAINT `ReplyComment_commentId_fkey` FOREIGN KEY (`commentId`) REFERENCES `Comment`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
