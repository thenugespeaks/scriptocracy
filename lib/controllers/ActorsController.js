ActorsController = MeteorisController.extend({
    /* get subscribtion from server with parameter criteria, and sort/limit */
    subscriptions: function() {
        var sort = MeteorisGridView.getSorting();
        sort.limit = this.limit();

        console.log("inside ActorsController:subscriptions()");

        this.subscription = this.subs.subscribe('userData');
        console.log("subscribing to userData");
        this.subscription = this.subs.subscribe('users');
        console.log("subscribing to users");
        //this.subscription = this.subs.subscribe('user');
        //this.subscription = this.subs.subscribe('opportunities', this.getCriteria(), sort);
        //console.log("subscribing to opportunities");
        //this.subscription = this.subs.subscribe('singleOpportunity', this.getCriteria());
        //console.log("subscribing to singleOpportunity");
        this.subscription = this.subs.subscribe('invitations');

        //this.subscription = this.subs.subscribe('actors', this.getCriteriaMega(), sort);
        this.subscription = this.subs.subscribe('actors', sort);
        console.log("subscribing to actors");
        //this.subscription = this.subs.subscribe('singleActor', this.getCriteria());
        //console.log("subscribing to singleActor");

        this.subscription = this.subs.subscribe('actortags');
        console.log("subscribing to actortags");
        this.subscription = this.subs.subscribe('myscripts');
        console.log("subscribing to myscripts");

        this.subscription = this.subs.subscribe('scriptRoles');
        console.log("subscribing to scriptRoles");

        this.subscription = this.subs.subscribe('actorRoles');
        console.log("subscribing to actorRoles");

        this.subscription = this.subs.subscribe('comments', this.params._id);
        console.log("subscribing to comments");

    },
    /* event searching data by user input with parameter */
    search: function(t) {

        Router.go('actorsIndex', {limit: this.limit()}, {query: "q=" + t.find('#search').value});
    },
    searchTags: function(t) {

      var d = new Date();
      d.setDate(d.getDate()-1);
      //Router.go('oppsIndex', {limit: this.limit()}, {query: "q=" + t.find('#search').value});
      Router.go('actorsIndex', {limit: this.limit()}, {query: "q=" + t});
      //return Opportunities.find({ $and: [{tags: t, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
    },
    searchCategory: function(t) {
      if (t == 'Male') {
        t = 'M';
      } else if (t == 'Female') {
        t = 'F';
      } else { t = 'T';};

      Router.go('actorsIndex', {limit: this.limit()}, {query: "q=" + t + "&category=true"});
      //return Opportunities.find({ $and: [{tags: t, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
    },
    searchMega: function(t) {

        Router.go('actorsIndex', {limit: this.limit()});
      //Router.go('actorsIndex', {limit: this.limit()}, {query: "q=" + t + "&category=true"});
      //return Opportunities.find({ $and: [{tags: t, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
  },
    /* @override getCriteria */
    getCriteria: function() {
        var search = this.params.query.q ? this.params.query.q : "";
        var category = this.params.query.category;
        var ownerId = "";
        var isOrg = Meteor.users.findOne({_id: Meteor.userId()}).profile.isOrg;
        var accountEmail = Meteor.users.findOne({_id: Meteor.userId()}).emails[0].address;

        if(isOrg != undefined){
            if (isOrg == 'true'){
                ownerId = Meteor.userId();
            }
        } else {
            //use accounts invitationHostID
            if (accountEmail != ""){
                ownerId = Invitations.findOne({email: accountEmail}).invitationHost;
            }

        }

        if (category == 'true'){

          return {
                    ownerId: ownerId,
                    $or: [
                        {Gender: {$regex: search, $options: 'i'}}
                    ]

          };

        } else {

          return {
                    ownerId: ownerId,
                    $or: [
                        {FirstName: {$regex: search, $options: 'i'}},
                        {LastName: {$regex: search, $options: 'i'}},
                        {tags: {$regex: search, $options: 'i'}},
                        {Location: {$regex: search, $options: 'i'}}
                    ]

          };

        }



    },
    getCriteriaMega: function() {
        var search = Session.get('searchActorTextParms');
        var category = Session.get('searchCategoryParms');
        var tags = Session.get('searchTagParms');
        var location = Session.get('searchLocationParms');
        var arrCategory;
        var arrTags;


        //no need to do any of the following because it is being handled in publications
        //on the server side so it only sends a subscription of actors.
        /*
        var ownerId = "";
        var isOrg = Meteor.users.findOne({_id: Meteor.userId()}).profile.isOrg;
        var accountEmail = Meteor.users.findOne({_id: Meteor.userId()}).emails[0].address;


        if(isOrg != undefined){
            if (isOrg == 'true' || isOrg == true){
                ownerId = Meteor.userId();
            } else {
                //use accounts invitationHostID
                if (accountEmail != ""){
                    ownerId = Invitations.findOne({email: accountEmail}).invitationHost;
                }
            }
        } else {
            //use accounts invitationHostID
            if (accountEmail != ""){
                ownerId = Invitations.findOne({email: accountEmail}).invitationHost;
            }

        }
        */

        //prep categories
        if (category != '' && category != null && category != 'undefined'){
            arrCategory = category.split(',');
        } else {
            arrCategory = ['M','F','T'];
        }

        //prep searchbox text
        if (search == '' || search == null || search == 'undefined'){
            search = '';
        }

        //dynamically build search query
        var qry = {};

        var qry = {
            $or: [
               {FirstName: {$regex: search, $options: 'i'}},
               {LastName: {$regex: search, $options: 'i'}}
           ]
       };

        qry.Gender = {$in: arrCategory};

        //prep tags
        if (tags != '' && tags != null && tags != 'undefined'){
            arrTags = tags.split(',');

            qry.tags = {$in: arrTags};

        }

        if (location != '' && location != null && location != 'undefined'){

            qry.Location = location;

        }

        return qry;
    },
    index: function() {
        //var sort = MeteorisGridView.getSorting();
        var sort = {limit: 45, sort: {LastName: 1}};
        sort.limit = this.limit();

        //var models = Actors.find(this.getCriteria(), sort);
        var models = Actors.find(this.getCriteriaMega(), sort);

        console.log("inside ActorsController index function");

        return this.render('actorsIndex', {
            data: {
                ready: this.subscription.ready,
                isEmpty: models.count() === 0 ? true : false,
                models: models,
                hasMore: this.limit() == models.fetch().length ? this.route.path({limit: this.limit() + this.increment}) : null,
            }
        });
    },
    /*
    opportunity_page: function() {


      return this.render('opportunityPage', {
        data: {
          model: this._loadModel(this.getId()),
        }

      });
    },
    */
    view: function() {
        return this.render('actorsView', {
            data: {
                model: this._loadModel(this.getId()),
            }
        });
    },
    /* private get user input docs */
    _getDoc: function(t) {
        return {
            title: t.find('#title').value,
            content: t.find('#content').value,
        };
    },
    /* uploading file using cfs:fileSystem package + cfs:ejson */
    _uploadImage: function() {
        var imageId = null;
        var file = $('#image').get(0).files[0];
        if (file) {
            var image = Images.insert(file, function(err) {
                if (err) {
                    MeteorisFlash.set('danger', err.message);
                    throw new Meteor.Error(err);
                }
            });
            imageId = image._id;
        }

        return imageId;
    },
    /* event inserting data */
    insert: function(t) {
        if (this._post) {
            //uploading file using cfs:fileSystem package + cfs:ejson

            console.log("inside ActorsController insert");
            var imageId = this._uploadImage();

            //set inserted doc
            var doc = this._getDoc(t);
            doc.imageId = imageId;

            Opportunities.insert(doc, function(err, _id) {
                if (err) {
                    MeteorisFlash.set('danger', err.message);
                    throw new Meteor.Error(err);
                }
                MeteorisFlash.set('success', "Success Inserting Actors");
                Router.go('actorsView', {_id: _id});
            });
        }
        return this.render('actorsInsert', {});
    },
    /* event updating data */
    update: function(t) {
        var _id = this.getId();
        var model = this._loadModel(_id);

        console.log("inside ActorsController update");

        if (this._post) {
            //uploading file using cfs:fileSystem package + cfs:ejson
            var imageId = this._uploadImage();

            //remove old image if user inputting new image
            if (imageId && model.imageId)
                Images.remove(model.imageId);

            //set updated doc
            var doc = this._getDoc(t);
            doc.imageId = imageId ? imageId : model.imageId;

            Opportunities.update(_id, {$set: doc}, function(err) {
                if (err) {
                    MeteorisFlash.set('danger', err.message);
                    throw new Meteor.Error(err);
                }
                MeteorisFlash.set('success', "Success Updating Posts");
            });
            Router.go('actorsView', {_id: _id});
        }
        return this.render('actorsUpdate', {
            data: {
                model: model,
            }
        });
    },
    /* event removing data by id */
    remove: function(_id) {
        Actors.remove(_id, function(err) {
            if (err) {
                MeteorisFlash.set('danger', err.message);
                throw new Meteor.Error(err);
            }
            MeteorisFlash.set('success', "Success Removing Actors");
        });
    },
    _loadModel: function(_id) {
        return Actors.findOne(_id);
    },
});
