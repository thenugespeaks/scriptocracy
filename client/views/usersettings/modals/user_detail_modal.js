Template.userDetailModal.helpers({
	resizeModal: function() {
		$('.modal-lg').width('95%');
		$('.modal-footer').css({'border-top':'0px'});

	},
	userDetails: function() {
		return Meteor.users.find({_id: Session.get('userDetailId')});
	},
	domain: function() {
		var a = document.createElement('a');
		a.href = this.url;
		return a.hostname;
	},
	isChecked: function(){

      var docChecked = Meteor.users.findOne({_id: Session.get('userDetailId')},
                          {
                              'profile.emailSubscription': 1,
                              'profile.weeklyOppsReport': 1,
                              'profile.dailyOppsReport': 1,
                              'profile.weeklyActorReport': 1,
							  'profile.hasWriting': 1,
							  'profile.hasWritingTools': 1,
							  'profile.hasCasting': 1

                          });

      //docChecked.forEach(function (docChecked) {
        Meteor.defer(function() {

			if (docChecked.profile.hasWriting) {
			  $('.onoff-has-writing').prop('checked', true);
			}else if (docChecked.profile.hasWriting == false) {
			  $('.onoff-has-writing').prop('checked', false);
			}else if (docChecked.profile.hasWriting == undefined)
			  {//default user setting on
				$('.onoff-has-writing').prop('checked', false);
			  }

		  if (docChecked.profile.hasWritingTools) {
			  $('.onoff-has-writing-tools').prop('checked', true);
		  }else if (docChecked.profile.hasWritingTools == false) {
			  $('.onoff-has-writing-tools').prop('checked', false);
		  }else if (docChecked.profile.hasWritingTools == undefined)
			  {//default user setting on
				$('.onoff-has-writing-tools').prop('checked', false);
			  }

			  if (docChecked.profile.hasCasting) {
  			  $('.onoff-has-casting').prop('checked', true);
  			}else if (docChecked.profile.hasCasting == false) {
  			  $('.onoff-has-casting').prop('checked', false);
  			}else if (docChecked.profile.hasCasting == undefined)
  			  {//default user setting on
  				$('.onoff-has-casting').prop('checked', false);
  			  }

          if (docChecked.emailSubscription) {
            $('.onoffemail').prop('checked', true);
          }else if (docChecked.emailSubscription == false) {
            $('.onoffemail').prop('checked', false);
          }else if (docChecked.emailSubscription == undefined)
            {//default user setting on
              $('.onoffemail').prop('checked', false);
            }

            if (docChecked.profile.weeklyOppsReport) {
              $('.onoff-weekly-opp-email').prop('checked', true);
            }else if (docChecked.profile.weeklyOppsReport == false) {
              $('.onoff-weekly-opp-email').prop('checked', false);
            }else if (docChecked.profile.weeklyOppsReport == undefined)
              {//default user setting on
                $('.onoff-weekly-opp-email').prop('checked', false);
              }

              if (docChecked.profile.dailyOppsReport) {
                $('.onoff-daily-opp-email').prop('checked', true);
              }else if (docChecked.profile.dailyOppsReport == false) {
                $('.onoff-daily-opp-email').prop('checked', false);
              }else if (docChecked.profile.dailyOppsReport == undefined)
                {//default user setting on
                  $('.onoff-daily-opp-email').prop('checked', false);
                }

                if (docChecked.profile.weeklyActorReport) {
                  $('.onoff-weekly-actor-email').prop('checked', true);
                }else if (docChecked.profile.weeklyActorReport == false) {
                  $('.onoff-weekly-actor-email').prop('checked', false);
                }else if (docChecked.profile.weeklyActorReport == undefined)
                  {//default user setting on
                    $('.onoff-weekly-actor-email').prop('checked', false);
                  }
        });

      //});
    }
});

Template.userDetailModal.events = {

	'click .onoff-has-writing': function(e) {
      var mode = $(e.target).is(':checked');
	  Meteor.call('toggleHasWriting', Session.get('userDetailId'), mode);
      return true;
     },
	'click .onoff-has-writing-tools': function(e) {
	    var mode = $(e.target).is(':checked');
		  Meteor.call('toggleHasWritingTools', Session.get('userDetailId'), mode);
	    return true;
	},
	 'click .onoff-has-casting': function(e) {
        var mode = $(e.target).is(':checked');
  	  	Meteor.call('toggleHasCasting', Session.get('userDetailId'), mode);
        return true;
    },
	'click .onoffemail': function(e) {
      //e.preventDefault();
      var mode = $(e.target).is(':checked');
      Meteor.call('toggleEmailSubscription', Session.get('userDetailId'), mode);
      return true;
      },
      'click .onoff-weekly-opp-email': function(e) {
        //e.preventDefault();
        var mode = $(e.target).is(':checked');
        Meteor.call('toggleWeeklyOpps', Session.get('userDetailId'), mode);
        return true;
      },
      'click .onoff-daily-opp-email': function(e) {
        //e.preventDefault();
        var mode = $(e.target).is(':checked');
        Meteor.call('toggleDailyOpps', Session.get('userDetailId'), mode);
        return true;
      },
      'click .onoff-weekly-actor-email': function(e) {
        //e.preventDefault();
        var mode = $(e.target).is(':checked');
        Meteor.call('toggleWeeklyActor', Session.get('userDetailId'), mode);
        return true;
      },
	  'click #push-report-daily-opp': function (e) {
		  Meteor.call('oppsReport', Session.get('userDetailId'), 'daily opps');
		  Meteor.call('oppsReport', Session.get('userDetailId'), '3 day opps');
          return true;
	  },
		'click #push-report-daily-writing-email': function (e) {
		  Meteor.call('dailyWritingEmail', Session.get('userDetailId'), 'daily');
          return true;
	  },
	  'click #push-report-weekly-opp': function (e) {
		  Meteor.call('weeklyOppsReport', Session.get('userDetailId'));
          return true;
	  },
	  'click #push-report-weekly-actor': function (e) {
		  Meteor.call('weeklyActorReport', Session.get('userDetailId'));
          return true;
	  }


};
