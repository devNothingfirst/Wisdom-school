const BaseUrl = "http://localhost:5000/api/admin"
const Urls = {
    GETEVENTS : `${BaseUrl}/event`,
    GETGALLERY : `${BaseUrl}/event/gallerywithid`,
    GETALLIMAGES : `${BaseUrl}/event/gallery/images`,
    GETANNOUNCEMENTS : `${BaseUrl}/announcements`   ,
    GETLANDINGIMAGES : `${BaseUrl}/landing/all`
}

export default Urls