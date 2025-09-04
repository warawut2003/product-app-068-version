import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


async function seedProduct() {
    await prisma.product.createMany({
        data: [
            {
                name: "Air Jordan MVP 92",
                description: "อะไรจะเหนือกว่า AJ7 ได้ ก็ AJ7 ที่ปรับโฉมมาใหม่ในซิลลูเอทไม่หุ้มข้อไง เราเริ่มต้นด้วยส่วนบนแบบมีเลเยอร์และพื้นรองเท้าชั้นกลางอันเป็นเอกลักษณ์ที่เปลี่ยนรุ่นออริจินัลให้กลายเป็นรุ่นคลาสสิกทันทีที่เปิดตัว จากนั้นเราได้เพิ่มส่วนเน้นจากผ้าและส่วนหุ้มข้อบุนวมทรงโลว์คัทเพื่อให้ลุคโมเดิร์นที่สดใหม่",
                price: 5500.0,
                catagoryId: "cc90882c-18db-4772-b40d-cd9d22aebaed",
                imageUrl: "https://res.cloudinary.com/dxxkobgps/image/upload/v1755767692/shoes_air_jordan_MVP_92_xnhrax.png",
            },
            {
                name: "Nike SB Vertebrae",
                description: "Vertebrae ใส่ชินเท้าได้เร็วและพังช้า จึงให้ทรงที่ใส่กระชับเสมอตั้งแต่แกะออกจากกล่อง พาเลทสีดั้งเดิมของ Nike เพิ่มกลิ่นอายเรโทรที่ลงตัวให้กับรองเท้าสไตล์โมเดิร์นคู่นี้",
                price: 3200.0,
                catagoryId: "cc90882c-18db-4772-b40d-cd9d22aebaed",
                imageUrl: "https://res.cloudinary.com/dxxkobgps/image/upload/v1755767839/Nike_SB_Veratebrae_dlmc6g.png",
            },
            {
                name: "Nike Calm RealTree",
                description: "เพลิดเพลินกับประสบการณ์ที่สงบและสบายไม่ว่าจะไปที่ไหนในวันหยุด รองเท้าแตะคู่นี้ผลิตด้วยโฟมที่นุ่มแต่รองรับได้ดี แต่งสไตล์ได้ง่ายไม่ว่าจะใส่หรือไม่ใส่ถุงเท้า และยังมีแผ่นรองฝ่าเท้าแบบมีเท็กซ์เจอร์ที่ช่วยให้เท้ากระชับเข้าที่อยู่เสมอ",
                price: 2100.0,
                catagoryId: "0908dbe4-2bfb-438b-ad8a-13fbb24cd980",
                imageUrl: "https://res.cloudinary.com/dxxkobgps/image/upload/v1755767959/Nike_Calm_RealTree_munfzv.png",
            },
            {
                name: "Nike Pegasus Trail 5 GORE-TEX SP",
                description: "กันน้ำได้ดี และระบายอากาศได้ดีในทุกสภาพอากาศ รองเท้าคู่นี้มีส่วนบนแบบ GORE-TEX ที่ช่วยให้เท้าของคุณแห้งและสบายแม้ในวันที่ฝนตก",
                price: 6300.0,
                catagoryId: "60f74873-f184-4a68-b5df-93b4caf5f60d",
                imageUrl: "https://res.cloudinary.com/dxxkobgps/image/upload/v1755767959/NIike_pegasus_Trail_vte8zt.png",
            },
        ],
    });
}

async function seedUser() {
    await prisma.user.create({
        data : {
            name: "T-Dat",
            email: "Teedat2546@gmail.com",
            password: "25462510Td",
        }
    })
}

async function seedCategory() {
    await prisma.category.createMany({
        data: [
        { cge_name: "รองเท้าผ้าใบ" },
        { cge_name: "รองเท้าแตะ" },
        { cge_name: "รองเท้ากีฬา" },
    ]
    })
}


async function main() {

    await seedProduct();
    // await seedUser();
    // await seedCategory();


    console.log(" Seeded data successfully!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });