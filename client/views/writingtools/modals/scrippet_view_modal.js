Template.scrippetViewModal.rendered = function() {

};

Template.scrippetViewModal.helpers({
    scrippetDetails: function () {
        return Scrippets.find({_id: Session.get('scrippetDetailId')});
    },
	getTags: function(){
		return Tags.find({},{sort: ["tagName", "asc"]});
	},
	getDate: function(){
			return new Date();
	},
    makeOppTagsMultiSelect: function(){

		var strTags = '<select id="opp-tags-multiselect" class="opp-tags-multiselect" multiple="multiple">';
			//calling util function to return dd items
			strTags = strTags + oppTagsDDItems + '</select>';
			return new Handlebars.SafeString(strTags);
	},
    getAuthorPic: function(userId) {

		if (Meteor.user()){
			var pic = Meteor.users.findOne({_id: userId}).profile.image;
			if (pic) {
				return pic;
			} else return '/images/noimage.png';
		}
	},
    getOwnerName: function(userId){
		return Meteor.users.findOne({_id: userId}).profile.name;
	},
	getWatcherName: function(userId){
		return Meteor.users.findOne({_id: userId}).profile.name;
	},
    getScrippetDescription: function (_id, url) {
        if (url != null && url != undefined && url != ""){
            return '<iframe src="'+url+'" width="100%" height="500px"></iframe>'
        }
        else {
            return this.scrippetText;
        }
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
	'submit form': function(e) {
		e.preventDefault();

		var checkedTags = Session.get('submitOppTagParms');
		var chkTweetOpp = $('#tweetOpp').is(':checked');
		var chkPrivateOpp = $('#privateOpp').is(':checked');
        var chkOpenEnded = $('#openEndedOpp').is(':checked');
        var chkRecurringOpp = $('#recurringOpp').is(':checked');
		var createdByAdmin = '0';

		var isUserAdmin = false;
		var userEmail = Meteor.user().emails[0].address;

		if (userEmail == 'admin@scriptocracy.com' || userEmail == 'admin@scriptocracy.net') {
			isUserAdmin = true;
		}

		if (chkPrivateOpp){
			createdByAdmin = '0';
		} else {
			createdByAdmin = '1';
		}

		console.log('createdByAdmin: ' + createdByAdmin);

		//format dates
		var startdate = $(e.target).find('[name=start-date]').val();
		startdate = new Date(startdate);

        var deadline = null;

        if (chkOpenEnded){
    		deadline = new Date("2050-01-01 12:00:00.000Z");
        } else {
            deadline = new Date($(e.target).find('[name=deadline]').val());
        }

		var tweetStatus = $(e.target).find('[name=ta-tweetMsg]').val();

		var opportunity = {
			url: $(e.target).find('[name=url]').val(),
			title: $(e.target).find('[name=title]').val(),
			message: $(e.target).find('[name=message-submit]').html(),
			deadline: deadline,
			startdate: startdate,
			createdByAdmin: createdByAdmin,
            isRecurring: chkRecurringOpp,
            isOpenEnded: chkOpenEnded,
			category: $(e.target).find('[name=opp-category]').val(),
			location: $(e.target).find('[name=opp-location]').val(),
			additionalInfo: $(e.target).find('[name=additional-info]').val(),
			tags: checkedTags
		}

		//function call to collections/opportunities.js
		Meteor.call('opportunity', opportunity,
			function(error, id) {
				if (error) {
					//display error to user
					MeteorisFlash.set('danger', error.message);
					throwError(error.reason);

					if (error.error === 302)
						Router.go('opportunityPage', {_id: error.details})
				}
				else {
					if (chkTweetOpp == true){
						//tweet this if tweet is checked and use is admin
						var bitlyToken = 'c2de806153752ed95d062f3567f5b95d11f06f43';
				        var apiUrl = 'https://api-ssl.bitly.com/v3/shorten?access_token=' + bitlyToken;
				        apiUrl = apiUrl + '&longUrl=http://scriptocracy.net/opportunities/page/opportunity_page/' + id;

				        HTTP.call( 'GET', apiUrl, {}, function( error, response ) {
							  if ( error ) {
							    console.log( error );
							  } else {

								var shortUrl = response.data.data.url;
								tweetStatus = tweetStatus.replace('[URL]', shortUrl);

								Meteor.call('newTweet', tweetStatus, function callback(error, tweets) {

							  	     if (error) {
							  	         console.log("error: " + error);

							  	     } else {
							  	         console.log('successful tweet!');
							  	     }

							  	 });
							  }
							});
					}
					MeteorisFlash.set('success', 'Opportunity added');
					Router.go('opportunityPage', {_id: id});
				}
			});
	},
	'click .message': function(e) {
		//var noteIDs = e.currentTarget.id;
		 $('input[name=hdnMessage]').val(e.currentTarget.id);
		alert("e.currentTarget.id = " + e.currentTarget.id);

	},
	'click .add-tag': function(e) {
		e.preventDefault();
		var tagName = $('input:text[name=add-tag]').val();
		console.log('tagName to add = ' + tagName);

		Tags.insert({
		tagName: tagName,
		isAdmin: 1
	   });
	},
    'click #openEndedOpp': function(e) {

        var chkOpenEnded = $('#openEndedOpp').is(':checked');

        if (chkOpenEnded){
            $('#divOppDeadline').hide();
        } else {
            $('#divOppDeadline').show();
        }


	},
	'click #tweetOpp': function(e){
		var isVisible = $('#divTweetMsg').is(':visible');

		if (isVisible){
			$('#divTweetMsg').hide();
			$('#lbl-tweet-count').hide();
		} else {
			var tweetStatus = $("input[name=title]").val();
			var deadline = $("input[name=deadline]").val();
			tweetStatus = tweetStatus + ' due ' + moment(deadline).format('MM/DD/YYYY') + ' [URL] ' + ' #scriptocracy';
			$('#divTweetTextArea').val(tweetStatus);
			$('#lbl-tweet-count').text((131-tweetStatus.length));
			$('#divTweetMsg').show();
			$('#lbl-tweet-count').show();
		}

	},
    'change #opp-tags-multiselect': function (e) {
		var selOppTags = $('#opp-tags-multiselect').val();
		Session.set('submitOppTagParms', selOppTags);
	},
	'keypress #divTweetTextArea': function(e){
		var tweetLength = $('#divTweetTextArea').val().length;
		$('#lbl-tweet-count').text((131-tweetLength));
	}
	// 'change #url': function(e) {
	// 	e.preventDefault();
	// 	var url = $('input:text[name=url]').val();
	// 	console.log('url=' + url);
    //
	// 	Meteor.call('scrapeWebsite', url, function(error, results){
    //
	// 		if (error) {
	// 			console.log("error: " + error);
    //             MeteorisFlash.set('danger', error.message);
    //
	// 		} else if (results.statusCode == 200){
    //
	// 			var cleanHTML = results.content;
    //             $('#message-submit').html(cleanHTML);
    //
	// 			//set title
	// 			var xmlString = cleanHTML;
	// 			parser = new DOMParser();
	// 			doc = parser.parseFromString(xmlString, "text/html");
	// 			var title = doc.getElementsByTagName('title');
    //
	// 			if (title.length > 0) {
	// 				$('input[name=title]').val(title[0].innerText.trim());
	// 			}
	// 		}
	// 	});
	// }


});
