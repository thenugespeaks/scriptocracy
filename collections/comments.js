Comments = new Meteor.Collection('comments');

Meteor.methods({
	comment: function(commentAttributes) {

		var user = Meteor.user();
		var commentType = commentAttributes.commentType;

		console.log("comments.js :: user._id=" + user._id);

		comment = _.extend(_.pick(commentAttributes, 'postId', 'body','isPrivate'), {
			id: commentAttributes.id,
			userId: user._id,
			author: user.profile.name,
			submitted: new Date().getTime(),
			commentType: commentType,
			isPrivate: commentAttributes.isPrivate
		});

		if (commentType == 'actors') {

			var actor = Actors.findOne(commentAttributes.id);

			//update the actor with the number of comments
			Actors.update(comment.id, {$inc: {commentsCount: 1}});

			//create comment, save the id
			comment._id = Comments.insert(comment);

			//now create a notification informing the user there's a new comment
			createCommentNotification(comment);

			var hostName = process.env.ROOT_URL;
			var actorName = actor.FirstName + ' ' + actor.LastName;

			var styles = '<style> .cover-sm { object-fit: cover;  width: 200px;  height: 200px;	}	.comments {	list-style-type: none;	margin: 0;}';
				styles = styles + '.comments li h4 { font-size: 16px;	margin: 0;	}	.comments li h4 .date {	font-size: 12px; font-weight: normal;}';
				styles = styles + '.comments li h4 a {	font-size: 12px; } .comments li p:last-child {	margin-bottom: 0	}';
				styles = styles + '.comment-date {	font-size: 10px; font-weight: normal;	} .modal-title {  margin: 0; line-height: 1.42857143; font-family:Helvetica Neue,Arial,sans-serif;}';
				styles = styles + '</style>';

			var actorImg = actor.profile.image;
			var emailMsg = '';
			var htmlBody = '<h2>New comment for actor: ' + actorName + '</h2>';

			htmlBody = htmlBody + '<span class="script-category-small"><h3>' + user.profile.name + ' wrote: ';
			htmlBody = htmlBody + '&ldquo;'+commentAttributes.body+'&rdquo;</h3></span><br><span class="comment-date">on '+ moment(new Date()).format('MM-DD-YYYY, h:mm:ss a') + '</span><hr>';

			var numComments = Comments.find({id: actor._id}).count();

			if (numComments > 1){
				htmlBody = htmlBody + '<div><span class="script-category-small">There are '+(numComments - 1)+' previous comments.  <a href="';
				htmlBody = htmlBody + hostName + 'actors/actors_page/' + actor._id+'">Click here to view them</a></span></div>';
			}

			if (actorImg != ''){
				htmlBody = htmlBody + '<div class="modal-title"><img id="profile-picture" class="cover-sm" style="line-height: 10px; object-fit: cover;width: 150px;height: 150px;" src="'+actorImg+'"/></div><br><br>';
			}

			var txtEmailFooter = "<br><div style='padding:0px 15px 15px 15px;font-family:Helvetica Neue,Arial,sans-serif;text-align:left;color:#999999;font-size:12px;line-height:16px;text-decoration:none;border-bottom:1px #e0e7f0 solid;'>" +
               "You are receiving this e-mail because you are using the Scriptocracy service.  If you feel you are receiving this email in error, please contact " +
               "<a href='mailto:admin@scripocracy.net?subject=Please remove me from your system ("+user.profile.name+")' target='_blank'>admin@scripocracy.net</a></div>";

			emailMsg = styles + htmlBody + txtEmailFooter;

			//email comment to user
			Email.send({
				to: user.emails[0].address,
				from: 'postmaster@scriptocracy.net',
				subject: 'You have a new comment about ' + actorName,
				text: '',
				html: emailMsg
			});

			console.log("comment email sent! " + emailMsg);

		}
		else if (commentType == 'opportunities') {
			var post = Opportunities.findOne(commentAttributes.id);
			console.log("postid = " + commentAttributes.id)

			//update the post with the number of comments
			Opportunities.update(comment.id, {$inc: {commentsCount: 1}});

			//create comment, save the id
			comment._id = Comments.insert(comment);

			//now create a notification informing the user there's a new comment
			createCommentNotification(comment);

			//var user = Meteor.user();
			var htmlBody = '<h2>New comment for opportunity: ' + post.title + '</h2><h3>' + user.profile.name;
			htmlBody = htmlBody + ' wrote:</h3><i>&quot;' + comment.body + '&quot;</i><hr>';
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
		}

		//ensure the user is logged in
		//test comment nitrous
		if (!user)
			throw new Meteor.Error(401, "You need to login to make comments");

		if (!commentAttributes.body)
			throw new Meteor.Error(422, "Please write some content");

		return comment._id;
	},
	deleteComment: function(id){
		Comments.remove({_id: id});
		return true;
	}

});
