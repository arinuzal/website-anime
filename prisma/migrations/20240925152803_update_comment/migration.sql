/*
  Warnings:

  - You are about to drop the column `comment` on the `replycomment` table. All the data in the column will be lost.
  - You are about to drop the column `replyCommentId` on the `replycomment` table. All the data in the column will be lost.
  - Added the required column `commentId` to the `replyComment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `replycomment` DROP COLUMN `comment`,
    DROP COLUMN `replyCommentId`,
    ADD COLUMN `commentId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `replyComment` ADD CONSTRAINT `replyComment_commentId_fkey` FOREIGN KEY (`commentId`) REFERENCES `Comment`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
