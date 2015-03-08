Template.comment.helpers({
	submittedText: function() {
		return new Date(this.submitted).toString();
	},
	getCommenter: function (commenterId) {
		console.log('commenterid = ' + commenterId);
		return Meteor.users.findOne({_id: commenterId}).profile.name;
		//return Meteor.user({_id: commenterId}).profile.name;
	},
	getProfilePicture: function(commenterId) {
		console.log('commenterid = ' + commenterId);
		var pic = Meteor.users.findOne({_id: commenterId}).profile.image;

		if (pic) {

			return pic;
		} else return '/images/noimage.png';
	}
});
