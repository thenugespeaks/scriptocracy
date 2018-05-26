
Meteor.methods({
  toggleEmailSubscription: function(userId, mode){
        Meteor.users.update({
            _id: userId
          },
          {$set: {'emailSubscription': mode}});
  },
  toggleWeeklyOpps: function(userId, mode){
        Meteor.users.update({
            _id: userId
          },
          {$set: {'profile.weeklyOppsReport': mode}});
  },
  toggleWeeklyActor: function(userId, mode){
        Meteor.users.update({
            _id: userId
          },          {$set: {'profile.weeklyActorReport': mode}});

  },
  toggleDailyOpps: function(userId, mode){
        Meteor.users.update({
            _id: userId
          },
          {$set: {'profile.dailyOppsReport': mode}});
  },
  toggleDailyWritingEmail: function(userId, mode){
        Meteor.users.update({
            _id: userId
          },
          {$set: {'profile.dailyWritingEmail': mode}});
  }

});
