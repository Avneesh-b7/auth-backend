import multer from "multer";

const storageDisk = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./src/public/files/");
  },
  filename: function (req, file, cb) {
    // const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// const storageInMem = multer.memoryStorage({
//   destination: (req, file, cb) => {
//     cb(null, "public/uploads/"); // local folder to save files (must exist or be writable)
//   },
//   filename: (req, file, cb) => {
//     // give each file a unique name
//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });

const storageInMem = multer.memoryStorage();

const multerUploader = multer({ storage: storageDisk });
const multerInMemUploader = multer({ storage: storageInMem });

export { multerUploader, multerInMemUploader };
