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
		debugger;
		console.log("deleting comment click: " + this._id);
		var actorId = Session.get("actorDetailId");
		Meteor.call('deleteComment', this._id);

		//now decrement actor comment count
		var actor = Actors.findOne({_id: actorId});
		//get comment count
		var commCount = actor.commentsCount;

		if (commCount > 0){
			//decrement by one
			commCount = commCount - 1;
			console.log("decrement count: " + commCount);
			Actors.update({_id: actorId}, {$set: { commentsCount: commCount }});
			console.log("Actor updated succesfully");
		}
		return true;
	}


};
