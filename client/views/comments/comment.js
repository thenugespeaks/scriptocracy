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

Template.comment.events = {
	'click .close-comment': function(e) {
		e.preventDefault();

		console.log("deleting comment click: " + this._id);
		Meteor.call('deleteComment', this._id);
		return true;
	}


};
