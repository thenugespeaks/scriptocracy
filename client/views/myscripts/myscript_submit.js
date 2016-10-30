Template.myScriptSubmit.helpers({

	getScriptList: function(){
    //console.log("getScriptList for user " + Meteor.userId());
    //console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
    return MyScripts.find({userId: Meteor.userId(), isCampaign: false});
  }

});

Template.myScriptSubmit.events({
	'submit form': function(e) {
		e.preventDefault();

		var myscript = {
			type: $(e.target).find('[name=script-type]').val(),
			title: $(e.target).find('[name=title]').val(),
			message: $(e.target).find('[name=message]').val()
		}
		//Console.log("opp submit id = " + id);

		//function call to collections/opportunities.js
		Meteor.call('myscript', myscript,
			function(error, id) {
				if (error) {
					//display error to user
					throwError(error.reason);

					if (error.error === 302)
						Router.go('myScripts', {_id: error.details})
				}
				else {
					//Router.go('myScripts', {_id: id});
					// Session.set('selScriptId', _id);
					// Router.go('rolesSubmit');
				}
			});

			var id = MyScripts.findOne({title: myscript.title})._id;
			//Session.set('selScriptId', id);
			Session.set('selectedScriptId',id);
			Router.go('rolesSubmit');
			//Router.go('myScripts');
		//post._id = Posts.insert(post);
		//Router.go('postPage', post);
	}
});
