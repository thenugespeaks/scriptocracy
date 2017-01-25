
Template.UserDashboard.helpers({
	comments: function() {
		return Comments.find({postId: this._id});
	},
	getOppNameHeader: function(){
       var opp = Opportunities.findOne({_id: Session.get('oppEditId')});
       if (opp){
          return opp.title;
       }
    },
	getOppDescription: function() {
		return Opportunities.find({_id: this._id}, {message: 1});
	},
	getAssignedScripts: function() {

		console.log("getAssignedScripts oppid = " + this._id);
		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id});
	},
	hasAssignedScripts: function() {

		var numScripts = MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}).count();
		//console.log("hasAssigned numScripts = " + numScripts + "for opp " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

	},
	getOppsQ: function() {
		return Opportunities.find({ userId: Meteor.userId(), isDraft: true});
	},
	hasOppsInQ: function () {
		var oppsQCount = Opportunities.find({ userId: Meteor.userId(), isDraft: true}).count();
		if (oppsQCount > 0 ){
			return true;
		} else {
			return false;
		}
	},
	getScriptCount: function() {
		return MyScripts.find({ userId: Meteor.userId()}).count();
	},
	getNumberAssignedScripts: function() {
		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}).count();
	},
	getSuggestedOpportunities: function(oppCategory) {
		console.log("oppCategory = " + oppCategory);
		return Opportunities.find({category: oppCategory, _id: {$ne: this._id}}, {limit: 5});

	},
	getCurrentOppsCount: function() {


	},
	getCurrentOppsByCategoryCount: function(category) {
		return Opportunities.find({ category: category, deadline: {"$gt": new Date()}}, {sort: [["deadline", "asc"]]}).count();
	},
	getUpcomingOpps: function() {
		return Opportunities.find({watchers: {userId: Meteor.userId()}, deadline: {"$gt": new Date()}}, {sort: [["deadline", "asc"]]});
	},
	getTrendingOpps: function() {
		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]]});
		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
		return Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] }, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
	},
	getNewWeeklyOpps: function() {

		var d = new Date();
		d.setDate(d.getDate()-7);
		var d2 = new Date();
        d2.setDate(d2.getDate()-2);

		console.log("getNewWeeklyOpps " + d);

		//return Opportunities.find({submitted: {"$gt": d}});
		return Opportunities.find({ $and: [{ submitted: {$gte: d}, deadline: {$gte: d2}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] });

	},
	getAcceptedScripts: function () {
		return MyScripts.find(
		{
			userId: Meteor.userId(),
			'opportunities.oppStatus': 'Accepted'
		});
	},
	getAcceptedOpp: function (scriptId) {
		sentOpps = new Mongo.Collection(null);

		MyScripts.find({ _id: scriptId}).forEach(function(obj){

				for (i=0; i< obj.opportunities.length; i++)
				{

					var currOpp = Opportunities.find({_id: obj.opportunities[i].oppID}).fetch();
						if (obj.opportunities[i].oppStatus == 'Accepted'){
							sentOpps.insert(
								{
									'title': obj.title,
									'type': obj.type,
									'userId': obj.userId,
									'scriptID': obj._id,
									'oppTitle': currOpp[0].title,
									'oppID': currOpp[0]._id,
									'dateSent': obj.opportunities[i].dateSent
								}
							)
						}
			}
		});

		return sentOpps.find();
	},
	getSentScripts: function () {
		return MyScripts.find(
		{
			userId: Meteor.userId(),
			'opportunities.oppStatus': 'Sent'
		});
	},
	getSentOpp: function (scriptId) {
		sentOpps = new Mongo.Collection(null);

		MyScripts.find({ _id: scriptId}).forEach(function(obj){

				for (i=0; i< obj.opportunities.length; i++)
				{

					var currOpp = Opportunities.find({_id: obj.opportunities[i].oppID}).fetch();
						if (obj.opportunities[i].oppStatus == 'Sent'){
							sentOpps.insert(
								{
									'title': obj.title,
									'type': obj.type,
									'userId': obj.userId,
									'scriptID': obj._id,
									'oppTitle': currOpp[0].title,
									'oppID': currOpp[0]._id,
									'dateSent': obj.opportunities[i].dateSent
								}
							)
						}
			}
		});

		return sentOpps.find();
	},
	getSentScriptsCount: function() {
		//var myScr = MyScripts.find({_id: Meteor.userId()}).fetch();
		MySentScript = new Mongo.Collection(null);

		MyScripts.find(
		{
			userId: Meteor.userId(),
			'opportunities.oppStatus': 'Sent'
		},
		{
			'opportunities': 1
		}
	).forEach(function(obj){

			for (i=0; i< obj.opportunities.length; i++){

			var currOpp = Opportunities.find({_id: obj.opportunities[i].oppID}).fetch();
			if (obj.opportunities[i].oppStatus == 'Sent'){
				MySentScript.insert(
					{
						'title': obj.title,
						'type': obj.type,
						'userId': obj.userId,
						'scriptID': obj._id,
						'oppTitle': currOpp[0].title
					}
				)
			}

			}
	});

	Session.set("dash-sent-scripts-count", MySentScript.find().count());
	return MySentScript.find().count();

	},
	getActiveOppsCount: function() {

		var d = new Date();
		d.setDate(d.getDate()-1);

		//return Opportunities.find({deadline: {$gte: d}}).count();
		return Opportunities.find({ $and: [{ deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]}).count();

	},
	getRandomQuote: function() {

		var randomIndex = Math.floor(Math.random() * (WritingQuotes.find().count() - 0) + 1);

		console.log("randomIndex = " + randomIndex);
		console.log("quote count = " + WritingQuotes.find({randomIndex: randomIndex}).count());

		//throw new Meteor.Error(401, "What's up?");

		return WritingQuotes.find({randomIndex: randomIndex});
	},
	getAdminUsers: function() {
		console.log("getAdminUsers");
		return Meteor.users.find({},{$sort: ["createdAt", -1], limit: 25});
		//return Meteor.users.find();
	},
	getAdminReportLog: function() {
		return ReportsLog.find({}, {$sort: ["dateSent", -1], limit: 25});
	},
	getScripts: function() {
		//return MyScripts.find({userId: Meteor.userId()},{ 'opportunities.oppStatus' : 'Sent'});
		return MyScripts.find({userId: Meteor.userId()}, {$sort: ["title", 1], limit: 25});

	},
	getOppsCountByScriptID: function(scriptID) {

		var scriptCount;

		MyScripts.find(
		{
			_id: scriptID
		},
		{
			'opportunities': 1
		}
	).forEach(function(obj){
		scriptCount = obj.opportunities.length

	});

		return scriptCount;
	},
	getDeadlinesThisMonth: function () {

		var d = new Date();
		var d2 = new Date();
        d2.setDate(d2.getDate()+30);

			var myScr = MyScripts.find({userId: Meteor.userId()}).fetch();

			MyScriptOpps = new Mongo.Collection(null);

			MyScripts.find(
		  {
				userId: Meteor.userId()
		  },
			{
				'opportunities': 1
			}
		).forEach(function(obj){

				for (i=0; i< obj.opportunities.length; i++){

					//returns one array element
					var myOpps = Opportunities.find({_id: obj.opportunities[i].oppID}).fetch();

					if (myOpps.length > 0) {
						MyScriptOpps.insert(
							{
								'title': obj.title,
								'type': obj.type,
								'userId': obj.userId,
								'oppStatus': obj.opportunities[i].oppStatus,
								'oppID': obj.opportunities[i].oppID,
								'oppNote': obj.opportunities[i].notes,
								'oppTitle': myOpps[0].title,
								'oppDeadline': myOpps[0].deadline,
								'oppCategory': myOpps[0].category,
								'oppDateStarted': myOpps[0].dateStarted,
								'scriptID': obj._id

							}
						)

					}

				}


		});

		//return MyScriptOpps.find({oppDeadline: {$and:[{$gte: d}, {$lte: d2}]}}).count();
		return MyScriptOpps.find({ $and: [{ oppDeadline: {$gte: d}, oppDeadline: {$lte: d2}}] }).count();
	},
	getScriptsOppsSent: function() {
		//return MyScripts.find({userId: Meteor.userId()},{ 'opportunities.oppStatus' : 'Sent'});
		return MyScripts.find({userId: Meteor.userId(), 'opportunities.oppStatus' : 'Sent'});

	},
	getSentSubmissionsCount: function(scriptID) {
		console.log("getSentSubmissionsCount: scriptID = " + scriptID);
		var scriptCount = MyScripts.find({userId: Meteor.userId(), _id: scriptID, 'opportunities.oppStatus' : 'Sent'}).count();
		console.log("getSentSubmissionsCount: scriptCount = " + scriptCount);
		return scriptCount;

	},
	getSentStatuses: function(oppStatus, oppID) {

		console.log("getSentStatuses: " + oppStatus + '-' + oppID);
		if (oppStatus == 'Sent')
		{
			return Opportunities.findOne({_id: oppID});
		}
	}
	/*
	getAreaChart: function() {

		$.getScript("http://cdnjs.cloudflare.com/ajax/libs/raphael/2.1.0/raphael-min.js", function() {
			//callbcak function
			// $.getScript("http://code.jquery.com/jquery-1.8.2.min.js", function() {
			// 	//callbcak function
			// });
			$.getScript("http://cdn.oesmith.co.uk/morris-0.4.1.min.js", function() {
				//callbcak function
				Morris.Area({
				  element: 'area-example',
				  data: [
				    { y: '2015-01-01', a: 100, b: 90 },
				    { y: '2015-02-01', a: 75,  b: 65 },
				    { y: '2015-03-01', a: 50,  b: 40 },
				    { y: '2015-04-01', a: 75,  b: 65 },
				    { y: '2015-05-01', a: 50,  b: 40 },
				    { y: '2015-06-01', a: 75,  b: 65 },
				    { y: '2015-07-01', a: 100, b: 90 },
						{ y: '2015-08-01', a: 100, b: 90 },
						{ y: '2015-09-01', a: 100, b: 90 },
						{ y: '2015-10-01', a: 100, b: 90 },
						{ y: '2015-11-01', a: 100, b: 90 },
						{ y: '2015-12-01', a: 100, b: 90 }
				  ],
				  xkey: 'y',
				  ykeys: ['a', 'b'],
					xLabels: 'month',
					xLabelFormat: function(d) { return d.getMonth()+1},
				  labels: ['Playwriting', 'Screenwriting']
				});
			});

		});


	}*/
});


// myTemplate.js
Template.UserDashboard.topGenresChart = function() {
    return {
			chart: {
            type: 'area'
        },
        title: {
            text: 'US and USSR nuclear stockpiles'
        },
        subtitle: {
            text: 'Source: <a href="http://thebulletin.metapress.com/content/c4120650912x74k7/fulltext.pdf">' +
                'thebulletin.metapress.com</a>'
        },
        xAxis: {
            allowDecimals: false,
            labels: {
                formatter: function () {
                    return this.value; // clean, unformatted number for year
                }
            }
        },
				yAxis: {
            title: {
                text: 'Nuclear weapon states'
            },
            labels: {
                formatter: function () {
                    return this.value / 1000 + 'k';
                }
            }
        },
        tooltip: {
            pointFormat: '{series.name} produced <b>{point.y:,.0f}</b><br/>warheads in {point.x}'
        },
        plotOptions: {
            area: {
                pointStart: 1940,
                marker: {
                    enabled: false,
                    symbol: 'circle',
                    radius: 2,
                    states: {
                        hover: {
                            enabled: true
                        }
                    }
                }
            }
        },
				series: [{
            name: 'Playwrighting',
            data: [null, null, null, null, null, 6, 11, 32, 110, 235, 369, 640,
                1005, 1436, 2063, 3057, 4618, 6444, 9822, 15468, 20434, 24126,
                27387, 29459, 31056, 31982, 32040, 31233, 29224, 27342, 26662,
                26956, 27912, 28999, 28965, 27826, 25579, 25722, 24826, 24605,
                24304, 23464, 23708, 24099, 24357, 24237, 24401, 24344, 23586,
                22380, 21004, 17287, 14747, 13076, 12555, 12144, 11009, 10950,
                10871, 10824, 10577, 10527, 10475, 10421, 10358, 10295, 10104]
        }, {
            name: 'Screenwriting',
            data: [null, null, null, null, null, null, null, null, null, null,
                5, 25, 50, 120, 150, 200, 426, 660, 869, 1060, 1605, 2471, 3322,
                4238, 5221, 6129, 7089, 8339, 9399, 10538, 11643, 13092, 14478,
                15915, 17385, 19055, 21205, 23044, 25393, 27935, 30062, 32049,
                33952, 35804, 37431, 39197, 45000, 43000, 41000, 39000, 37000,
                35000, 33000, 31000, 29000, 27000, 25000, 24000, 23000, 22000,
                21000, 20000, 19000, 18000, 18000, 17000, 16000]
        }]
    };
};

Template.UserDashboard.events({
	'click .opp-detail-link': function(e) {
  		e.preventDefault();
  		Session.set('oppDetailId', $(e.target).attr('id'));
  		return true;
  	},
	'click .opp-edit-draft-link': function(e) {
		e.preventDefault();
		Session.set('oppEditId', this._id);
		return true;
	}
	// 'shown.bs.modal #modal-opp-edit': function(e){
	// 	//reset select item to default
	// 	if (this.isOpenEnded){
	// 		$('#openEndedOpp').prop('checked', true);
	// 		$('#divOppDeadline').hide();
	// 	} else {
	// 		$('#openEndedOpp').prop('checked', false);
	// 		$('#divOppDeadline').show();
	// 	}
	//
	// }

});
