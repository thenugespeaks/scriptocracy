Template.comment.helpers({
	submittedText: function() {
		return new Date(this.submitted).toString();
	},
	getCommenter: function () {
		return Meteor.users.findOne({_id: this.userId}).profile.name;
		//return Meteor.user({_id: commenterId}).profile.name;
	},
	getProfilePicture: function() {
		var pic = Meteor.users.findOne({_id: this.userId}).profile.image;

		if (pic) {
			return pic;
		} else return '/images/noimage.png';
	}
});
