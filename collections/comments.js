Comments = new Meteor.Collection('comments');

Meteor.methods({
	comment: function(commentAttributes) {
		var user = Meteor.user();
		var post = Opportunities.findOne(commentAttributes.postId);
		console.log("postid = " + commentAttributes.postId)
		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to make comments");

		if (!commentAttributes.body)
			throw new Meteor.Error(422, "Please write some content");

		if (!post)
			throw new Meteor.Error(422, "You must comment on a post");

		comment = _.extend(_.pick(commentAttributes, 'postId', 'body'), {
			userId: user._id,
			author: user.profile.name,
			submitted: new Date().getTime()
		});

		//update the post with the number of comments
		Opportunities.update(comment.postId, {$inc: {commentsCount: 1}});

		//create comment, save the id
		comment._id = Comments.insert(comment);

		//now create a notification informing the user there's a new comment
		createCommentNotification(comment);

		var user = Meteor.user();
		var htmlBody = '<h2>New comment for opportunity: ' + post.title + '</h2><h3>' + user.emails[0].address;
		htmlBody = htmlBody + 'wrote:</h3><i>&quot;' + comment.body + '&quot;</i><hr>';
		htmlBody = htmlBody + '<small>' + moment(new Date()).format('MM-DD-YYYY, h:mm:ss a') + '</small>';


		//email comment to user
		Email.send({
			to: post.author,
			from: 'postmaster@scriptocracy.net',
			subject: 'You have a new comment on your post: ' + post.title,
			text: '',
			html: htmlBody
		});

		console.log("comment email sent! " + htmlBody);


		return comment._id;
	}

});
