Notifications = new Meteor.Collection('notifications');

Notifications.allow({
	update: ownsDocument
});

createCommentNotification = function(comment) {

	console.log("notifications.js :: comment.id=" + comment.id);

	if (comment.commentType == 'opportunities') {
		var post = Opportunities.findOne(comment.id);

		if (comment.userId !== post.userId) {
			Notifications.insert({
				userId: post.userId,
				postId: post._id,
				commentId: comment._id,
				commenterId: comment.userId,
				commenterName: comment.author,
				read: false
			});
		}

	} else if (comment.commentType == 'actors') {

	}



};
