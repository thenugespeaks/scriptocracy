Template.opportunityPage.helpers({
	comments: function() {
		return Comments.find({oppId: this._id});
	}
});