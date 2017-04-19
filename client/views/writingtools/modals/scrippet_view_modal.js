Template.scrippetViewModal.helpers({
    scrippetDetails: function () {
        return Scrippets.find({_id: Session.get('scrippetDetailId')});
    },
	getTags: function(){
		return Tags.find({},{sort: ["tagName", "asc"]});
	},
    getAuthorPic: function(userId) {

		if (Meteor.user()){
            var pic = Meteor.users.findOne({_id: userId});
			if (pic != undefined){
				return pic.profile.image;
			} else {
				return '/images/noimage.png';
			}
		}
	},
    getOwnerName: function(userId){
		return Meteor.users.findOne({_id: userId}).profile.name;
	},
	// getWatcherName: function(userId){
	// 	return Meteor.users.findOne({_id: userId}).profile.name;
	// },
    getScrippetDescription: function (_id, url) {
        // if (url != null && url != undefined && url != ""){
        //     return '<iframe src="'+url+'" width="100%" height="500px"></iframe>'
        // }
        // else {
        //     return this.scrippetText;
        // }
        return this.scrippetText;
    },
    makeTagLinks: function(tags) {
		var strLink = "";

		if (tags != null)
		{
			if (tags.length > 0)
			{
				var arrTags = tags.toString().split(",");
				for (var i in arrTags) {
				  strLink = strLink + "<span class='search-tags badge badge-default search-tag-badge'>" + arrTags[i] + "</span> ";
				}
				return strLink.substring(0, strLink.length-2);
			} else {
				return strLink;
			}
		}
		return strLink;
	}
});

Template.scrippetViewModal.events({
	// 'click .message': function(e) {
	// 	//var noteIDs = e.currentTarget.id;
	// 	 $('input[name=hdnMessage]').val(e.currentTarget.id);
	// 	alert("e.currentTarget.id = " + e.currentTarget.id);
    //
	// }
});
