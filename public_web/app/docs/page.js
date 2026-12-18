'use client';

import Link from 'next/link';

const tenantGuides = [
    {
        step: '01',
        title: 'Tìm phòng trống & So sánh giá khu vực',
        desc: 'Sử dụng Bản đồ giá để xem mặt bằng giá thuê theo tỉnh/thành phố, sau đó lọc phòng trống theo mức giá và tiện ích mong muốn (máy lạnh, gác lửng, WC riêng...).',
        href: '/rooms',
        cta: 'Xem phòng trống',
    },
    {
        step: '02',
        title: 'Tra cứu hóa đơn & Thanh toán VietQR',
        desc: 'Vào Cổng Người Thuê, nhập Số điện thoại hợp đồng cùng 4 số cuối CCCD để xem chi tiết tiền phòng, chỉ số điện nước, tải phiếu báo PDF và quét mã VietQR chuyển khoản.',
        href: '/tenant',
        cta: 'Mở Cổng Người Thuê',
    },
    {
        step: '03',
        title: 'Theo dõi lịch sử đóng tiền & Hợp đồng',
        desc: 'Kiểm tra lại từng đợt thanh toán đã xác nhận, thời hạn hợp đồng, tiền cọc đang giữ và danh mục tài sản bàn giao trong phòng bất cứ lúc nào.',
        href: '/tenant',
        cta: 'Tra cứu hồ sơ',
    },
    {
        step: '04',
        title: 'Gửi yêu cầu sửa chữa trực tuyến',
        desc: 'Khi phòng gặp sự cố điện, nước hoặc thiết bị hư hỏng, bạn có thể gửi phiếu báo sửa chữa trực tiếp để chủ nhà tiếp nhận và cập nhật tiến độ xử lý.',
        href: '/tenant',
        cta: 'Báo sự cố',
    },
];

const faqs = [
    {
        q: 'Tại sao khi tra cứu hóa đơn cần nhập thêm 4 số cuối CCCD?',
        a: 'Để đảm bảo quyền riêng tư của người thuê, hệ thống đối chiếu đồng thời Số điện thoại và 4 số cuối CCCD đã đăng ký trên hợp đồng, tránh trường hợp người lạ biết số điện thoại xem được thông tin cá nhân.',
    },
    {
        q: 'Sau khi chuyển khoản qua mã VietQR, bao lâu hóa đơn được cập nhật?',
        a: 'Ngay sau khi chủ nhà kiểm tra biến động số dư và xác nhận trên hệ thống, trạng thái hóa đơn và lịch sử đóng tiền của bạn sẽ tự động chuyển sang Đã thanh toán.',
    },
    {
        q: 'Chủ nhà trọ quản lý phòng và chốt điện nước bằng cách nào?',
        a: 'Chủ trọ đăng nhập vào Kênh Chủ Trọ bằng tài khoản Google hoặc sử dụng ứng dụng di động Rental Manager để quản lý phòng, ghi chỉ số điện nước, lập hợp đồng và theo dõi công nợ.',
    },
];

export default function DocsPage() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-6 py-12 text-center">
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">
                    Hướng dẫn sử dụng Rental Manager
                </h1>
                <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">
                    Thông tin hỗ trợ dành cho người thuê phòng và chủ nhà trọ trong quá trình tìm phòng, tra cứu hóa đơn và quản lý vận hành.
                </p>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
                {/* Dành cho người thuê */}
                <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                    <div className="mb-6">
                        <h2 className="text-xl font-extrabold text-slate-900">Dành cho Người thuê & Khách tìm phòng</h2>
                        <p className="text-xs text-slate-500 mt-1">Các thao tác cơ bản trên cổng thông tin trực tuyến</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tenantGuides.map((item) => (
                            <div key={item.step} className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col justify-between">
                                <div>
                                    <span className="inline-block text-xs font-bold text-indigo-600 mb-1.5">Bước {item.step}</span>
                                    <h3 className="font-bold text-slate-900 text-base mb-2">{item.title}</h3>
                                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                                </div>
                                <div className="mt-4">
                                    <Link href={item.href} className="inline-flex items-center text-xs font-bold text-indigo-600 hover:text-indigo-700">
                                        {item.cta} →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Dành cho chủ trọ */}
                <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <h2 className="text-xl font-extrabold text-slate-900">Dành cho Chủ nhà trọ</h2>
                        <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
                            Đăng nhập Kênh Chủ Trọ bằng tài khoản Google để xem biểu đồ doanh thu, theo dõi công nợ, xuất báo cáo Excel/PDF, đăng thông báo chung cho khu trọ và tiếp nhận yêu cầu xem phòng hoặc báo sửa chữa từ khách thuê.
                        </p>
                    </div>
                    <Link
                        href="/admin"
                        className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm flex-shrink-0 transition-colors"
                    >
                        Vào Kênh Chủ Trọ →
                    </Link>
                </section>

                {/* Câu hỏi thường gặp */}
                <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                    <h2 className="text-xl font-extrabold text-slate-900 mb-5">Câu hỏi thường gặp</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50 p-4 sm:p-5">
                                <h3 className="font-bold text-slate-900 text-sm mb-1.5">{faq.q}</h3>
                                <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
