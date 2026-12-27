/** File sinh ra bằng `npm run api:types`, không sửa tay. */

export interface paths {
    "/store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Thông tin cửa hàng và cấu hình công khai */
        get: operations["getStore"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/locations/provinces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Danh sách tỉnh/thành
         * @description 34 tỉnh, thành phố, mã là mã hành chính nhà nước. Tên không kèm "Tỉnh", "Thành phố".
         */
        get: operations["listProvinces"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/locations/provinces/{provinceId}/wards": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Phường/xã của một tỉnh */
        get: operations["listWards"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/policies/{type}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Bản chính sách đang có hiệu lực */
        get: operations["getPolicy"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pickup-locations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Cửa hàng cho khách đến lấy */
        get: operations["listPickupLocations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/redirects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Đường dẫn cũ chuyển về đâu, Next.js gọi khi gặp trang 404 */
        get: operations["resolveRedirect"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Cây danh mục 3 cấp */
        get: operations["getCategoryTree"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/categories/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chi tiết danh mục và các thông số lọc được */
        get: operations["getCategory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/brands": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Danh sách thương hiệu */
        get: operations["listBrands"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Danh sách sản phẩm, lọc và phân trang
         * @description Chỉ gồm sản phẩm đang bán. Sản phẩm ngừng bán không có trong danh sách nhưng trang chi tiết vẫn mở được.
         */
        get: operations["listProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/facets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Các lựa chọn lọc kèm số lượng, nhận cùng bộ lọc với listProducts
         * @description Số lượng của mỗi nhóm được đếm khi **chưa** áp lựa chọn của chính nhóm đó, để khách tick thêm được lựa chọn khác trong nhóm. Nhóm không có sản phẩm nào thì không trả về. Thông số chữ và có/không là `OPTIONS`, thông số số là `RANGE`.
         */
        get: operations["getProductFacets"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Chi tiết sản phẩm
         * @description Mở được cả sản phẩm ngừng bán (`DISCONTINUED`), để đường dẫn trên Google không bị hỏng.
         */
        get: operations["getProduct"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sitemap/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Đường dẫn của mọi sản phẩm đang bán, để tạo sitemap cho Google
         * @description Next.js gọi khi dựng `/sitemap.xml`. Đường dẫn của danh mục lấy ở `GET /categories`.
         */
        get: operations["listSitemapProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/variants/offers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Giá và tồn kho hiện tại theo khách đang xem
         * @description Mã không tồn tại hoặc không còn bán thì không có trong kết quả. `price` là giá lẻ; `tiers` đã tính theo nhóm khách của người đang đăng nhập. Khách chưa đăng nhập vẫn gọi được. Chỉ trả 401 khi có gửi token nhưng token đã hết hạn, để frontend refresh rồi gọi lại, nếu không đại lý sẽ thấy giá lẻ.
         */
        get: operations["getVariantOffers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/suggestions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Gợi ý khi gõ
         * @description Tối đa 6 sản phẩm và 3 danh mục. Mỗi IP 60 lần một phút.
         */
        get: operations["suggest"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/{slug}/related": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Hàng thay thế, phụ kiện đang bán */
        get: operations["listRelatedProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/{slug}/reviews": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Đánh giá đã duyệt */
        get: operations["listReviews"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/{slug}/questions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Câu hỏi của khách và câu trả lời, câu hỏi mới nhất trước */
        get: operations["listQuestions"];
        put?: never;
        /**
         * Đặt câu hỏi hoặc trả lời
         * @description Ai đăng nhập cũng hỏi và trả lời được. Nhân viên viết thì hiện tên cửa hàng. Luôn trả về cả câu hỏi kèm mọi câu trả lời, để thay thẳng vào danh sách. Mỗi khách 10 lần một giờ.
         */
        post: operations["askQuestion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/variants/{variantId}/stock-alerts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Báo khi có hàng
         * @description Gửi một email khi món này mua lại được, rồi thôi. Đăng ký hai lần vẫn chỉ nhận một email.
         */
        post: operations["createStockAlert"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/flash-sales/current": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Flash sale đang chạy, không có thì trả 404 */
        get: operations["getCurrentFlashSale"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/verification-codes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Gửi mã OTP. Luôn trả 202 để không lộ email nào đã đăng ký */
        post: operations["sendVerificationCode"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Đăng ký, đặt cookie đăng nhập */
        post: operations["register"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Đăng nhập bằng email và mật khẩu, gộp giỏ hàng vãng lai
         * @description Thành công thì đặt cookie `access_token` và `refresh_token`. Có bật 2FA thì trả `MFA_REQUIRED` và chưa đăng nhập.
         */
        post: operations["login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/mfa/verification": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bước hai khi đăng nhập: nhập mã 2FA
         * @description Gọi khi lần đăng nhập trước trả `MFA_REQUIRED`. Cookie `auth_step` tự gửi kèm.
         */
        post: operations["verifyMfa"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/oauth/{provider}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Bắt đầu đăng nhập Google hoặc Facebook
         * @description **Mở bằng chuyển trang** (`window.location.href`), không gọi bằng `fetch`.
         */
        get: operations["startOauth"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/oauth/{provider}/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Google hoặc Facebook gọi về. Frontend không gọi API này
         * @description Luôn trả 302 về một trong các trang:
         *
         *     - `returnTo`: đã đăng nhập xong
         *     - `/dang-nhap/xac-thuc?returnTo=`: cần mã 2FA, xong thì mở trang `returnTo`
         *     - `/dang-nhap/hoan-tat?returnTo=`: cần hoàn tất hồ sơ, gọi tiếp `GET /auth/oauth-profile`, xong thì mở trang `returnTo`
         *     - `/dang-nhap?error=MÃ`: với `OAUTH_CANCELLED`, `OAUTH_FAILED`, `ACCOUNT_LOCKED`, `OAUTH_NOT_ALLOWED`
         */
        get: operations["oauthCallback"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/oauth-profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Thông tin lấy được từ Google/Facebook để điền sẵn */
        get: operations["getOauthProfile"];
        put?: never;
        /**
         * Hoàn tất đăng nhập Google/Facebook lần đầu
         * @description Email đã có tài khoản thì gắn vào tài khoản đó, chưa có thì tạo mới. Tài khoản đó có bật 2FA thì trả `MFA_REQUIRED`.
         */
        post: operations["completeOauthProfile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Đổi refresh token lấy phiên mới (đọc từ cookie)
         * @description Không cần gửi gì, cookie tự gửi kèm. Nhiều yêu cầu cùng lỗi 401 thì chỉ gọi API này **một lần**.
         */
        post: operations["refreshSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Đăng xuất, thu hồi refresh token */
        post: operations["logout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/password-resets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Đặt lại mật khẩu bằng OTP, thu hồi mọi phiên */
        post: operations["resetPassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Hồ sơ và quyền */
        get: operations["getMe"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Sửa hồ sơ */
        patch: operations["updateMe"];
        trace?: never;
    };
    "/me/deletion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Xoá tài khoản: ẩn danh hoá, đơn hàng vẫn giữ theo luật */
        post: operations["deleteMe"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/email": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Đổi email, xác minh bằng OTP */
        put: operations["changeEmail"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Đổi mật khẩu, thu hồi các phiên khác */
        put: operations["changePassword"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/sessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Các thiết bị đang đăng nhập */
        get: operations["listSessions"];
        put?: never;
        post?: never;
        /** Đăng xuất mọi thiết bị khác */
        delete: operations["revokeOtherSessions"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/sessions/{sessionId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Đăng xuất một thiết bị */
        delete: operations["revokeSession"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/mfa": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bắt đầu bật 2FA, nhận mã QR
         * @description Đang bật rồi thì trả 409 `INVALID_TRANSITION`.
         */
        post: operations["startMfaSetup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/mfa/confirmation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Xác nhận bật 2FA, nhận mã dự phòng */
        post: operations["confirmMfaSetup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/mfa/deletion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Tắt 2FA
         * @description Nhân viên tắt được, nhưng sẽ không vào được `/admin` cho tới khi bật lại.
         */
        post: operations["disableMfa"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/oauth-accounts/{provider}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Gỡ tài khoản Google hoặc Facebook */
        delete: operations["unlinkOauthAccount"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/addresses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Sổ địa chỉ */
        get: operations["listAddresses"];
        put?: never;
        /**
         * Thêm địa chỉ
         * @description Tối đa 20 địa chỉ, quá thì trả 400.
         */
        post: operations["createAddress"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/addresses/{addressId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Sửa địa chỉ */
        put: operations["updateAddress"];
        post?: never;
        /**
         * Xoá địa chỉ
         * @description Xoá địa chỉ mặc định thì địa chỉ thêm gần nhất thành mặc định.
         */
        delete: operations["deleteAddress"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Đơn hàng của tôi */
        get: operations["listMyOrders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Thông báo */
        get: operations["listNotifications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/notifications/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Đánh dấu đã đọc */
        post: operations["markNotificationsRead"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/company": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Thông tin xuất hoá đơn */
        get: operations["getMyCompany"];
        /** Lưu thông tin xuất hoá đơn */
        put: operations["saveMyCompany"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/wishlist": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Sản phẩm yêu thích đang bán, mới thêm trước */
        get: operations["listWishlist"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/wishlist/ids": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Mã mọi sản phẩm đã yêu thích, để tô trái tim ở danh sách và trang sản phẩm */
        get: operations["listWishlistIds"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/wishlist/{productId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Thêm yêu thích, gọi lại nhiều lần vẫn đúng. Tối đa 500 sản phẩm */
        put: operations["addToWishlist"];
        post?: never;
        /** Bỏ yêu thích */
        delete: operations["removeFromWishlist"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/points": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Điểm tích luỹ và lịch sử
         * @description Mỗi trang 50 dòng, mới nhất trước. Cách tính điểm nằm ở `loyalty` của `GET /store`.
         */
        get: operations["getMyPoints"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/reviews": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Đánh giá món đã mua */
        post: operations["createReview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Giỏ hàng, luôn tính lại giá và tồn kho */
        get: operations["getCart"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cart/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Thêm vào giỏ, đã có thì cộng số lượng */
        post: operations["addCartItem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cart/items/{variantId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Xoá khỏi giỏ */
        delete: operations["removeCartItem"];
        options?: never;
        head?: never;
        /** Đổi số lượng hoặc chọn/bỏ chọn */
        patch: operations["updateCartItem"];
        trace?: never;
    };
    "/checkout/quotes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Tính thử: tiền, phí ship, mã giảm giá, cách trả tiền dùng được. Không giữ hàng */
        post: operations["createQuote"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Đặt hàng: tính lại, giữ hàng, tạo giao dịch */
        post: operations["createOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/lookups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Tra đơn bằng mã và số điện thoại */
        post: operations["lookupOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chi tiết đơn */
        get: operations["getOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/{code}/payment-status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Kết quả thanh toán, trang kết quả gọi lặp lại */
        get: operations["getPaymentStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/{code}/payments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Thanh toán lại hoặc đổi cổng */
        post: operations["createPayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/{code}/cancellation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Huỷ đơn, hoặc gửi yêu cầu huỷ nếu shop đang chuẩn bị */
        post: operations["cancelOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/{code}/cart-items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Mua lại: cho các món của đơn vào giỏ, món nào hết hàng thì báo ở issues
         * @description Món đã có trong giỏ thì lấy số lớn hơn, không cộng. Giỏ vượt 100 món khác nhau thì trả 400.
         */
        post: operations["reorder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/{code}/returns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Yêu cầu trả hàng của đơn */
        get: operations["listOrderReturns"];
        put?: never;
        /**
         * Yêu cầu trả hàng hoặc bảo hành
         * @description Chỉ với đơn ở bước "Đã giao". Đơn tự sang "Hoàn thành" sau `order.auto_complete_days` ngày, trừ khi còn yêu cầu trả hàng chưa xong.
         */
        post: operations["createReturn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/uploads/signatures": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Xin chữ ký để tải ảnh, file thẳng lên Cloudinary. Ảnh sản phẩm và tài liệu cần quyền product.write
         * @description 1. Gọi API này để lấy chữ ký.
         *     2. `POST` file tới `uploadUrl` dạng `multipart/form-data`, kèm mọi trường trong `fields` và trường `file`.
         *     3. Lưu `publicUrl` vào sản phẩm, đánh giá hoặc hồ sơ.
         *
         *     Ảnh nhận JPG, PNG, WebP tối đa 5MB. Tài liệu nhận PDF, ZIP tối đa 10MB. Chữ ký dùng được 1 giờ. Chưa cấu hình Cloudinary thì trả 503.
         */
        post: operations["createUploadSignature"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/boms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** BOM đã lưu */
        get: operations["listBoms"];
        put?: never;
        /**
         * Tải file .xlsx/.csv, tối đa 800 dòng, 4MB
         * @description Tự tìm dòng tiêu đề và nhận cột theo tên của KiCad, Altium, EasyEDA hoặc tiếng Việt (mã, mô tả, số lượng, vị trí). Không có cột số lượng thì đếm số vị trí. Mỗi khách 20 lần một giờ, lưu tối đa 100 danh sách. File không đọc được thì lỗi nằm ở trường `file`.
         */
        post: operations["uploadBom"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/boms/{bomId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Kết quả dò mã, giá và tồn tính lại mỗi lần mở */
        get: operations["getBom"];
        put?: never;
        post?: never;
        /** Xoá BOM */
        delete: operations["deleteBom"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/boms/{bomId}/lines/{lineNo}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Chọn linh kiện khác hoặc đổi số lượng */
        patch: operations["updateBomLine"];
        trace?: never;
    };
    "/me/boms/{bomId}/cart-items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cho các dòng đã ghép vào giỏ
         * @description Lấy mọi dòng trừ `NONE`. Các dòng cùng một món thì cộng lại, rồi nâng số lượng lên cho đủ mức mua tối thiểu và bội số. Món đã có trong giỏ thì lấy số lớn hơn, nên bấm hai lần không thành gấp đôi.
         */
        post: operations["addBomToCart"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/coupons": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Mã giảm giá đang mở cho mọi người
         * @description Các mã có `isPublic`, đang chạy, còn lượt và không dành riêng cho nhóm khách nào. Mã sắp hết hạn xếp trước, tối đa 20 mã.
         */
        get: operations["listPublicCoupons"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/support-tickets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Gửi câu hỏi, khiếu nại. Khách vãng lai nhận trả lời qua email */
        post: operations["createTicket"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/support-tickets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Yêu cầu của tôi */
        get: operations["listMyTickets"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/support-tickets/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Nội dung trao đổi */
        get: operations["getMyTicket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/support-tickets/{code}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Trả lời tiếp */
        post: operations["replyMyTicket"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/articles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Bài viết */
        get: operations["listArticles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/articles/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chi tiết bài viết */
        get: operations["getArticle"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/banners": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Banner đang hiện */
        get: operations["listBanners"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/vnpay": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** IPN của VNPay. Luôn trả HTTP 200, kết quả nằm ở RspCode */
        get: operations["vnpayIpn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/momo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** IPN của MoMo, trả 204 trong 15 giây */
        post: operations["momoIpn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/sepay": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Tiền vào tài khoản ngân hàng */
        post: operations["sepayWebhook"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/ghn": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Trạng thái vận đơn. Xác thực bằng header bí mật tự cấu hình trên GHN */
        post: operations["ghnWebhook"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Danh sách sản phẩm */
        get: operations["adminListProducts"];
        put?: never;
        /** Thêm một sản phẩm kèm biến thể, tồn đầu kỳ */
        post: operations["adminCreateProduct"];
        delete?: never;
        options?: never;
        head?: never;
        /** Đổi trạng thái hoặc danh mục hàng loạt */
        patch: operations["adminBulkUpdateProducts"];
        trace?: never;
    };
    "/admin/products/{productId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chi tiết để sửa */
        get: operations["adminGetProduct"];
        /** Sửa sản phẩm, phải gửi version */
        put: operations["adminUpdateProduct"];
        post?: never;
        /** Xoá mềm, chỉ khi chưa có đơn */
        delete: operations["adminDeleteProduct"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/products/{productId}/relations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Hàng thay thế, phụ kiện */
        put: operations["adminSetRelations"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/products/{productId}/tags": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Gắn nhãn, nhãn chưa có thì tạo */
        put: operations["adminSetTags"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/products/{productId}/bundle-items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Thành phần của bộ kit
         * @description Gửi đủ danh sách, danh sách cũ bị thay hết. Có thành phần thì sản phẩm thành bộ kit (`BUNDLE`), không có tồn riêng, số bán được tính từ tồn của các món bên trong. Gửi rỗng thì về lại sản phẩm thường. Trả về `IN_USE` khi sản phẩm đã nhập kho, đã có đơn, đang nằm trong bộ kit khác, hoặc khi đổi thành phần của bộ đã có khách đặt.
         */
        put: operations["adminSetBundle"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Cây danh mục, gồm cả đang ẩn */
        get: operations["adminListCategories"];
        put?: never;
        /** Thêm danh mục */
        post: operations["adminCreateCategory"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/categories/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Sửa danh mục
         * @description Bỏ trống trường nào thì trường đó về mặc định. Đổi `parentId` thì cả nhánh con đi theo, tối đa 3 cấp.
         */
        put: operations["adminUpdateCategory"];
        post?: never;
        /** Xoá danh mục, chỉ khi không còn sản phẩm */
        delete: operations["adminDeleteCategory"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/brands": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Danh sách thương hiệu, gồm cả đang ẩn */
        get: operations["adminListBrands"];
        put?: never;
        /** Thêm thương hiệu */
        post: operations["adminCreateBrand"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/brands/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Sửa thương hiệu */
        put: operations["adminUpdateBrand"];
        post?: never;
        /** Xoá thương hiệu, chỉ khi không còn sản phẩm */
        delete: operations["adminDeleteBrand"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/categories/{id}/specs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Mẫu thông số của danh mục, để form thêm sản phẩm biết phải hiện ô nào */
        get: operations["adminGetCategorySpecs"];
        /** Đặt mẫu thông số của danh mục, thay toàn bộ danh sách cũ */
        put: operations["adminSetCategorySpecs"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/spec-definitions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Danh sách thông số */
        get: operations["adminListSpecs"];
        put?: never;
        /** Thêm thông số */
        post: operations["adminCreateSpec"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/spec-definitions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Sửa thông số */
        put: operations["adminUpdateSpec"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/tax-classes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Nhóm thuế và các mức theo ngày */
        get: operations["adminListTaxClasses"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/tax-classes/{id}/rates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Thêm mức thuế có hiệu lực từ một ngày */
        post: operations["adminAddTaxRate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/imports/template": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * File mẫu, cột thông số theo danh mục
         * @description Có `categoryId` thì thêm các cột thông số của danh mục đó, không có thì chỉ gồm các cột chung.
         */
        get: operations["downloadImportTemplate"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/imports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lịch sử nhập */
        get: operations["listImports"];
        put?: never;
        /**
         * Tải file lên, kiểm tra ở nền
         * @description Trả lời ngay. Hỏi lại `GET /admin/imports/{importId}` mỗi giây tới khi `VALIDATED` hoặc `FAILED`. Thiếu cột, cột lạ, quá 5.000 dòng thì `FAILED` kèm lý do.
         */
        post: operations["createImport"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/imports/{importId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Trạng thái và tiến độ */
        get: operations["getImport"];
        put?: never;
        post?: never;
        /**
         * Huỷ job chưa nhập
         * @description Chỉ huỷ được trước khi xác nhận.
         */
        delete: operations["cancelImport"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/imports/{importId}/rows": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Từng dòng và lỗi */
        get: operations["listImportRows"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/imports/{importId}/error-file": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * File Excel gốc kèm cột lỗi
         * @description Ô sai được tô đỏ, thêm cột Lỗi ở cuối. Nhập xong rồi thì chỉ gồm các dòng chưa vào được, sửa xong tải lên lại. File không có dòng lỗi thì 404.
         */
        get: operations["downloadImportErrors"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/imports/{importId}/confirmation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bắt đầu nhập các dòng hợp lệ
         * @description Mỗi sản phẩm vào trọn vẹn hoặc không vào. Đóng trang vẫn chạy tiếp. Không có dòng nào nhập được thì 409.
         */
        post: operations["confirmImport"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/products/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Xuất đúng định dạng file mẫu
         * @description Sửa rồi nhập lại được với `UPSERT`. Hai cột tồn kho để trống. Quá 5.000 dòng thì 400, hãy chọn danh mục.
         */
        get: operations["exportProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/product-images/bulk": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Gắn ảnh hàng loạt theo tên file là SKU
         * @description Tên file là SKU, thêm `_2`, `_3` nếu có nhiều ảnh: `DT-14W-1K.jpg`, `DT-14W-1K_2.jpg`. Ảnh JPG, PNG, WebP, mỗi ảnh tối đa 5MB, cả lần gửi tối đa 60MB. Gửi lại đúng ảnh cũ thì không bị thêm hai lần. SKU có dấu `/` thì gắn ở form sản phẩm.
         */
        post: operations["bulkUploadImages"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/product-images/bulk/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Xem trước ảnh nào khớp SKU nào
         * @description Chỉ gửi tên file, chưa tải ảnh lên. Kết quả theo đúng thứ tự gửi vào và cùng cách đoán SKU với lúc gắn thật.
         */
        post: operations["previewBulkImages"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/warehouses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Danh sách kho
         * @description Chỉ cần quyền xem sản phẩm, vì form sản phẩm và nhập Excel cũng phải chọn kho nhận tồn đầu kỳ.
         */
        get: operations["adminListWarehouses"];
        put?: never;
        /** Thêm kho */
        post: operations["adminCreateWarehouse"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/warehouses/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Sửa kho
         * @description Kho còn hàng, hoặc đang là kho mặc định, thì không tắt được: 409 `IN_USE`.
         */
        put: operations["adminUpdateWarehouse"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/suppliers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Danh sách nhà cung cấp */
        get: operations["adminListSuppliers"];
        put?: never;
        /** Thêm nhà cung cấp */
        post: operations["adminCreateSupplier"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/suppliers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Sửa nhà cung cấp */
        put: operations["adminUpdateSupplier"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/inventory": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Tồn kho theo biến thể và kho
         * @description Mỗi dòng là một biến thể ở một kho, gồm cả hàng đang về mà chưa từng có trong kho. `lowStock=true` chỉ lấy hàng đang bán, ở kho đang dùng, tồn đã xuống tới ngưỡng, xếp theo độ gấp, hết sạch trước, rồi tới số ngày còn đủ bán tăng dần (số còn bán được chia cho mức bán mỗi ngày của 30 ngày gần nhất). Món 30 ngày qua không bán được đứng sau, xếp theo tỷ lệ còn bán được trên ngưỡng. Không lọc thì xếp theo mã hàng.
         */
        get: operations["adminListInventory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/inventory/variants": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Tìm món để thêm vào phiếu kho
         * @description Tìm theo SKU, mã vạch, mã sản phẩm, tên. Đúng SKU hoặc đúng mã vạch thì đứng đầu, nên máy quét chỉ cần lấy dòng đầu tiên. Có cả món chưa từng nhập kho.
         */
        get: operations["adminFindStockItems"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/inventory/variants/lookup": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Tra nhiều mã một lần
         * @description Dùng khi dán danh sách từ Excel, khi mở lại phiếu nháp, khi lập phiếu nhập từ danh sách sắp hết. Mã không có thì không nằm trong kết quả.
         */
        post: operations["adminLookupStockItems"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/inventory/{variantId}/{warehouseId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Sửa ngưỡng cảnh báo, vị trí kệ. Không sửa được số tồn
         * @description Kho chưa từng có biến thể này thì tạo dòng tồn bằng 0, để đặt được ngưỡng trước khi hàng về.
         */
        patch: operations["adminUpdateInventory"];
        trace?: never;
    };
    "/admin/inventory/{variantId}/movements": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Thẻ kho
         * @description Mới nhất trước.
         */
        get: operations["adminListMovements"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/stock-documents": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Phiếu kho */
        get: operations["adminListStockDocs"];
        put?: never;
        /**
         * Tạo phiếu nháp
         * @description Phiếu nháp chưa đổi tồn. Không lập được phiếu tồn đầu kỳ ở đây, nó tự có khi thêm sản phẩm.
         */
        post: operations["adminCreateStockDoc"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/stock-documents/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chi tiết phiếu */
        get: operations["adminGetStockDoc"];
        /**
         * Sửa phiếu nháp
         * @description Chỉ sửa được phiếu nháp. Phiếu kiểm kho: dòng nào đổi số đếm thì ghi lại tồn hệ thống tại lúc đó, dòng không đổi thì giữ nguyên.
         */
        put: operations["adminUpdateStockDoc"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/stock-documents/{id}/completion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Hoàn tất: ghi sổ kho, đổi tồn, tính lại giá vốn
         * @description Không làm lại được. Chuyển, huỷ hay kiểm kho làm tồn xuống dưới số khách đang đặt thì trả 409 `OUT_OF_STOCK`, không ghi gì cả. Nhập sai thì lập phiếu kiểm kho để chỉnh.
         */
        post: operations["adminCompleteStockDoc"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/stock-documents/{id}/cancellation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Huỷ phiếu nháp */
        post: operations["adminCancelStockDoc"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Danh sách đơn */
        get: operations["adminListOrders"];
        put?: never;
        /** Tạo đơn qua điện thoại hoặc tại quầy */
        post: operations["adminCreateOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/orders/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chi tiết đơn */
        get: operations["adminGetOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Sửa địa chỉ, ghi chú trước khi giao */
        patch: operations["adminUpdateOrder"];
        trace?: never;
    };
    "/admin/orders/{code}/transitions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Chuyển trạng thái, chỉ nhận bước hợp lệ */
        post: operations["adminTransitionOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/order-transitions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Xác nhận hoặc đóng gói nhiều đơn */
        post: operations["adminBulkTransition"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/orders/{code}/shipments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Tạo vận đơn */
        post: operations["adminCreateShipment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/shipments/{id}/cancellation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Huỷ vận đơn */
        post: operations["adminCancelShipment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/orders/{code}/cancellation-request": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Từ chối yêu cầu huỷ của khách. Đồng ý thì gọi transitions với CANCELLED */
        delete: operations["adminRejectCancellation"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/shipments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Vận đơn */
        get: operations["adminListShipments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/cod-settlements": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Đánh dấu hãng đã chuyển tiền thu hộ, dán danh sách mã vận đơn */
        post: operations["adminSettleCod"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/orders/{code}/invoice": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Ghi số hoá đơn đã xuất */
        put: operations["adminMarkInvoiced"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/payments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Giao dịch thanh toán */
        get: operations["adminListPayments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/payments/{id}/confirmation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Xác nhận tay: chuyển khoản, tiền mặt, COD, khoản VNPAY hoặc MoMo cần kiểm tra */
        post: operations["adminConfirmPayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/payments/{id}/rejection": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Đã kiểm tra khoản REVIEW, không có tiền
         * @description Lần thanh toán thành `FAILED`, khách trả lại được nếu đơn còn hạn.
         */
        post: operations["adminRejectPayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/payments/{id}/reconciliation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Hỏi lại cổng thanh toán ngay */
        post: operations["adminReconcilePayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/bank-transactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Tiền vào tài khoản */
        get: operations["adminListBankTransactions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/bank-transactions/{id}/resolution": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Ghép với đơn hoặc bỏ qua */
        post: operations["adminResolveBankTransaction"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/shipping-rates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Bảng phí ship tự đặt */
        get: operations["adminGetShippingRates"];
        /** Thay toàn bộ bảng phí */
        put: operations["adminSetShippingRates"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/refunds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lệnh hoàn tiền */
        get: operations["adminListRefunds"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/orders/{code}/refunds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Hoàn tiền toàn phần hoặc một phần */
        post: operations["adminCreateRefund"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/refunds/{id}/confirmation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Xác nhận đã hoàn xong
         * @description Lệnh `MANUAL` thì sau khi chuyển khoản. Lệnh `GATEWAY` đang `PROCESSING` thì sau khi đã thấy tiền hoàn trên trang quản lý của cổng.
         */
        post: operations["adminConfirmRefund"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/refunds/{id}/cancellation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bỏ lệnh hoàn chưa xong
         * @description Lệnh `MANUAL` tạo nhầm, hoặc lệnh `GATEWAY` đang `PROCESSING` mà trang quản lý của cổng cho thấy không được thực hiện. Lệnh thành `FAILED`, tạo lại được lệnh khác.
         */
        post: operations["adminCancelRefund"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/refunds/{id}/reconciliation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Hỏi lại cổng khi lệnh hoàn đang PROCESSING */
        post: operations["adminReconcileRefund"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/returns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Yêu cầu trả hàng, bảo hành */
        get: operations["adminListReturns"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/returns/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chi tiết yêu cầu */
        get: operations["adminGetReturn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/returns/{code}/decision": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Duyệt hoặc từ chối, chọn hướng xử lý */
        post: operations["adminDecideReturn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/returns/{code}/receipt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Kho nhận hàng trả, tách hàng tốt và hỏng
         * @description Hàng tốt vào lại kho của đơn, số tiền phải hoàn được tính ở bước này. Hoàn đủ tiền thì yêu cầu tự đóng.
         */
        post: operations["adminReceiveReturn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/returns/{code}/completion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Đóng yêu cầu sau khi đã đổi hoặc sửa
         * @description Để dành cho đổi hàng và bảo hành. Trả hàng lấy lại tiền thì yêu cầu tự đóng khi hoàn đủ.
         */
        post: operations["adminCompleteReturn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/dashboard/todo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Việc cần xử lý ngay */
        get: operations["dashboardTodo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/dashboard/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Chỉ số kỳ này so với kỳ trước
         * @description Tính theo ngày giao xong, không gồm phí ship, đã trừ hàng trả. Khoảng bắt đầu từ thứ Hai và nằm trọn trong một tuần thì kỳ trước là cùng các thứ của tuần liền trước. Khoảng bắt đầu từ ngày 1 của tháng, quý hay năm và nằm trong tháng, quý, năm đó thì kỳ trước là cùng những ngày của tháng, quý, năm liền trước (tháng ngắn hơn thì dừng ở ngày cuối tháng). Khoảng khác thì lùi đúng số ngày. Kỳ đang xem chưa hết thì kỳ trước cũng chỉ tính tới cùng thời điểm, để không so nửa ngày với cả ngày. `compare=LAST_YEAR` thì kỳ trước là cùng những ngày của năm trước, 29/2 thành 28/2. Chọn tối đa 1.100 ngày.
         */
        get: operations["dashboardSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/dashboard/revenue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Doanh thu theo ngày, tuần hoặc tháng
         * @description Cùng cách tính với chỉ số chính, nên cộng các điểm lại đúng bằng doanh thu của kỳ. Đoạn không có đơn vẫn có, bằng 0. Đường so sánh ghép theo thứ tự: ngày, tuần theo ngày thứ mấy của khoảng (so với năm trước thì cùng ngày tháng), tháng theo tháng thứ mấy. Gộp theo ngày chọn tối đa 366 ngày, theo tuần, tháng tối đa 1.100 ngày. Tuần bắt đầu thứ Hai.
         */
        get: operations["dashboardRevenue"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/dashboard/top-products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Bán chạy
         * @description Năm sản phẩm đứng đầu trong kỳ, đã trừ hàng trả.
         */
        get: operations["dashboardTopProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/dashboard/payment-methods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Tỷ lệ cách thanh toán
         * @description Đếm đơn đã giao trong kỳ, nên cộng số đơn và số tiền lại đúng bằng chỉ số chính.
         */
        get: operations["dashboardPayments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/reports/revenue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Báo cáo doanh thu dạng bảng
         * @description Cùng cách tính với trang tổng quan. Mỗi dòng: tiền hàng − giảm giá − hàng trả = doanh thu. Cách chia theo thời gian xếp theo thời gian, còn lại xếp theo doanh thu giảm dần. Dòng nào cũng có doanh thu của chính nó ở kỳ so sánh: cùng đoạn thời gian, hoặc cùng sản phẩm, danh mục, thương hiệu, cách thanh toán. Chỉ có dòng có đơn trong kỳ đang xem, nên cộng cột so sánh các dòng có thể nhỏ hơn dòng tổng. Chia theo ngày chọn tối đa 366 ngày, các cách khác tối đa 1.100 ngày. Tuần theo ISO, bắt đầu thứ Hai.
         */
        get: operations["revenueReport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/dashboard/product-trends": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Hàng đang lên, đang xuống
         * @description So lượng bán của kỳ với kỳ so sánh, theo ngày đặt, bỏ đơn huỷ và đơn chờ thanh toán, trừ hàng trả. Chỉ xét món có từ 3 đơn trong cả hai kỳ. Xếp theo (kỳ này − kỳ trước) / (kỳ trước + 5), để món bán ít không chiếm đầu bảng chỉ vì tăng từ 1 lên 4. Chọn tối đa 1.100 ngày.
         */
        get: operations["dashboardProductTrends"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/reports/inventory": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Vốn tồn kho và hàng lâu không bán
         * @description Số của lúc này, cộng mọi kho. Giá trị tồn tính theo giá vốn bình quân. Hàng đọng là loại còn tồn mà `days` ngày gần nhất (tính cả hôm nay) không ai đặt, kể cả đặt qua bộ kit, và đã có trên hệ thống lâu hơn từng đó ngày. Người không có quyền `report.profit` vẫn xem được danh sách, nhưng các trường về tiền là `null`.
         */
        get: operations["inventoryReport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/reports/customers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Khách mới và khách quay lại
         * @description Một khách là một số điện thoại trên đơn. Tính theo ngày đặt, bỏ đơn huỷ và đơn chờ thanh toán. Khách mới của tháng là khách có đơn đầu tiên trong tháng đó. Chọn tối đa 1.100 ngày.
         */
        get: operations["customerReport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/reports/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Tỷ lệ huỷ, trả và giờ đặt đơn
         * @description Chọn đơn theo ngày đặt. Đơn chờ thanh toán chưa đếm. Tỷ lệ huỷ chia cho số đơn đặt, tỷ lệ trả chia cho số đơn đã giao. Hai tỷ lệ có kèm số của kỳ so sánh, chọn kỳ như trang tổng quan. Lưới thứ x giờ không tính đơn huỷ. Chọn tối đa 1.100 ngày.
         */
        get: operations["orderReport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/reports/coupons": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Hiệu quả mã giảm giá
         * @description Tính trên đơn đã giao trong khoảng, cùng cách tính doanh thu; đơn trả lại hết không tính. Chỉ liệt kê mã có lượt dùng, mã mang về nhiều doanh thu nhất đứng trên. Chọn tối đa 1.100 ngày.
         */
        get: operations["couponReport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/customers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Khách hàng */
        get: operations["adminListCustomers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/customers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chi tiết khách */
        get: operations["adminGetCustomer"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Đổi nhóm, khoá tài khoản */
        patch: operations["adminUpdateCustomer"];
        trace?: never;
    };
    "/admin/customers/{id}/mfa": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Gỡ 2FA giúp khách mất điện thoại
         * @description Chỉ làm sau khi xác minh đúng chủ tài khoản. Đăng xuất mọi thiết bị, gửi email báo và ghi nhật ký.
         */
        delete: operations["adminResetCustomerMfa"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/customer-groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Nhóm khách */
        get: operations["adminListCustomerGroups"];
        put?: never;
        /** Thêm nhóm khách */
        post: operations["adminCreateCustomerGroup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/customer-groups/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Sửa nhóm khách */
        put: operations["adminUpdateCustomerGroup"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/coupons": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Mã giảm giá */
        get: operations["adminListCoupons"];
        put?: never;
        /** Thêm mã */
        post: operations["adminCreateCoupon"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/coupons/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Sửa mã. Đã có người dùng thì không đổi được mã, loại và giá trị */
        put: operations["adminUpdateCoupon"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/flash-sales": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Flash sale */
        get: operations["adminListFlashSales"];
        put?: never;
        /** Thêm flash sale */
        post: operations["adminCreateFlashSale"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/flash-sales/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Sửa flash sale chưa bắt đầu */
        put: operations["adminUpdateFlashSale"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/customers/{id}/point-adjustments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cộng trừ điểm thủ công
         * @description Khách đọc được ghi chú trong lịch sử điểm. Trừ nhiều hơn số đang có thì trả `INSUFFICIENT_POINTS`, không trừ phần nào.
         */
        post: operations["adminAdjustPoints"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/support-tickets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Yêu cầu hỗ trợ */
        get: operations["adminListTickets"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/support-tickets/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Nội dung trao đổi */
        get: operations["adminGetTicket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Đổi trạng thái, giao người xử lý */
        patch: operations["adminUpdateTicket"];
        trace?: never;
    };
    "/admin/support-tickets/{code}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Trả lời khách */
        post: operations["adminReplyTicket"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/reviews": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Đánh giá chờ duyệt */
        get: operations["adminListReviews"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/reviews/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Duyệt, ẩn, trả lời */
        patch: operations["adminModerateReview"];
        trace?: never;
    };
    "/admin/articles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Bài viết, gồm cả bản nháp */
        get: operations["adminListArticles"];
        put?: never;
        /** Thêm bài viết */
        post: operations["adminCreateArticle"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/articles/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chi tiết để sửa */
        get: operations["adminGetArticle"];
        /** Sửa bài viết */
        put: operations["adminUpdateArticle"];
        post?: never;
        /** Xoá bài viết */
        delete: operations["adminDeleteArticle"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/article-categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Nhóm bài viết */
        get: operations["adminListArticleCategories"];
        put?: never;
        /** Thêm nhóm bài */
        post: operations["adminCreateArticleCategory"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/banners": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Banner */
        get: operations["adminListBanners"];
        put?: never;
        /** Thêm banner */
        post: operations["adminCreateBanner"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/redirects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Các đường dẫn đang chuyển hướng, mới nhất trước */
        get: operations["adminListRedirects"];
        put?: never;
        /**
         * Chuyển hướng đường dẫn cũ
         * @description Đổi slug sản phẩm hay danh mục thì hệ thống tự tạo, chỉ cần tạo tay cho link từ web cũ.
         */
        post: operations["adminCreateRedirect"];
        /** Bỏ chuyển hướng */
        delete: operations["adminDeleteRedirect"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/questions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Câu hỏi của khách ở mọi sản phẩm */
        get: operations["adminListQuestions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/questions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Ẩn hoặc hiện lại một câu hỏi, câu trả lời
         * @description Trả về cả câu hỏi kèm các câu trả lời, kể cả khi `id` là của một câu trả lời.
         */
        patch: operations["adminUpdateQuestion"];
        trace?: never;
    };
    "/admin/banners/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Sửa banner */
        put: operations["adminUpdateBanner"];
        post?: never;
        /** Xoá banner */
        delete: operations["adminDeleteBanner"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/policies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Các phiên bản chính sách
         * @description Xếp theo loại, bản mới nhất trước, gồm cả bản chưa tới ngày hiệu lực.
         */
        get: operations["adminListPolicies"];
        put?: never;
        /**
         * Đăng phiên bản mới, không sửa bản cũ
         * @description Số phiên bản tự tăng theo từng loại. Muốn huỷ một bản đã hẹn giờ thì đăng bản khác với đúng thời điểm đó, bản có số lớn hơn được dùng.
         */
        post: operations["adminPublishPolicy"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/staff": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Nhân viên */
        get: operations["adminListStaff"];
        put?: never;
        /**
         * Thêm nhân viên, gửi email đặt mật khẩu
         * @description Email có đường dẫn tới trang quên mật khẩu. Nhân viên lấy mã ở đó, đặt mật khẩu rồi bật 2FA.
         */
        post: operations["adminCreateStaff"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/staff/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Đổi vai trò, khoá tài khoản
         * @description Có tác dụng ngay. Khoá thì đăng xuất mọi thiết bị. Khoá hoặc bỏ vai trò của quản trị viên cuối cùng thì trả 409 `LAST_ADMIN`; người chưa đặt mật khẩu không được tính là còn quản trị viên.
         */
        patch: operations["adminUpdateStaff"];
        trace?: never;
    };
    "/admin/staff/{id}/mfa": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Gỡ 2FA giúp nhân viên mất điện thoại
         * @description Đăng xuất mọi thiết bị của người đó, gửi email báo và ghi nhật ký. Không tự gỡ cho chính mình (403).
         */
        delete: operations["adminResetStaffMfa"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Vai trò và quyền */
        get: operations["adminListRoles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/roles/{id}/permissions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Đặt quyền cho vai trò
         * @description Có tác dụng ngay với mọi nhân viên đang giữ vai trò. Vai trò `ADMIN` luôn có đủ quyền, không sửa được (403). Quyền `user.manage` chỉ dành cho `ADMIN`, gửi cho vai trò khác thì trả 400.
         */
        put: operations["adminSetRolePermissions"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/permissions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Mọi quyền trong hệ thống
         * @description Để vẽ bảng phân quyền. Phần trước dấu chấm là nhóm.
         */
        get: operations["adminListPermissions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Cấu hình */
        get: operations["adminGetSettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Sửa cấu hình
         * @description Một giá trị sai thì không lưu gì cả, `fields` ghi tên từng cấu hình sai. Tên lạ trả 400.
         *
         *     | Tên | Giá trị |
         *     |---|---|
         *     | `store.name`, `store.address` | Bắt buộc, tối đa 120 và 255 ký tự |
         *     | `store.hotline`, `store.email` | Bắt buộc, đúng dạng |
         *     | `store.tax_code` | 10, 12 hoặc 13 số (`0100000000-001`), bỏ trống được |
         *     | `payment.methods` | Ít nhất một trong `COD,VNPAY,MOMO,BANK_TRANSFER,CASH`, cách nhau bằng dấu phẩy |
         *     | `payment.momo_max_amount` | 1.000 tới 50.000.000 |
         *     | `payment.bank_name`, `payment.bank_account_name` | Tên ngân hàng, tên chủ tài khoản. Tối đa 100 và 120 ký tự, bỏ trống được |
         *     | `payment.bank_bin` | 6 số, dùng để tạo mã QR. Vietcombank 970436, VietinBank 970415, BIDV 970418, Agribank 970405, Techcombank 970407, MB 970422, ACB 970416, VPBank 970432, TPBank 970423, Sacombank 970403 |
         *     | `payment.bank_account_number` | 6 tới 19 chữ số. Đủ cả bốn ô ngân hàng thì khách mới chọn được chuyển khoản |
         *     | `order.payment_timeout_minutes` | 5 tới 1.440 |
         *     | `order.bank_transfer_timeout_hours` | 1 tới 168 |
         *     | `order.auto_complete_days` | 1 tới 60 |
         *     | `shipping.free_threshold` | Từ 0, bỏ trống là không miễn phí ship |
         *     | `import.max_rows`, `import.max_file_mb` | 1 tới 5.000 dòng, 1 tới 5 MB |
         */
        patch: operations["adminUpdateSettings"];
        trace?: never;
    };
    "/admin/audit-logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Nhật ký thao tác
         * @description Mới nhất trước.
         */
        get: operations["adminListAuditLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        ErrorCode: ErrorCode;
        FieldError: FieldError;
        ApiError: ApiError;
        ErrorResponse: ErrorResponse;
        PageMeta: PageMeta;
        CursorMeta: CursorMeta;
        CategoryNode: CategoryNode;
        Crumb: Crumb;
        SpecDef: SpecDef;
        CategoryDetail: CategoryDetail;
        Brand: Brand;
        PriceTier: PriceTier;
        MatchedVariant: MatchedVariant;
        ProductCard: ProductCard;
        SpecValue: SpecValue;
        FacetOption: FacetOption;
        Facet: Facet;
        Image: Image;
        Document: Document;
        Option: Option;
        Variant: Variant;
        ProductDetail: ProductDetail;
        SitemapEntry: SitemapEntry;
        VariantOffer: VariantOffer;
        FlashOffer: FlashOffer;
        Suggestion: Suggestion;
        Province: Province;
        Ward: Ward;
        Policy: Policy;
        StoreInfo: StoreInfo;
        VerificationRequest: VerificationRequest;
        RegisterRequest: RegisterRequest;
        LoginRequest: LoginRequest;
        LoginResult: LoginResult;
        RefreshResult: RefreshResult;
        VerificationSent: VerificationSent;
        MfaVerificationRequest: MfaVerificationRequest;
        OauthProfile: OauthProfile;
        OauthProfileRequest: OauthProfileRequest;
        Session: Session;
        SessionsRevoked: SessionsRevoked;
        MfaSetupRequest: MfaSetupRequest;
        MfaSetup: MfaSetup;
        MfaConfirmRequest: MfaConfirmRequest;
        MfaRecoveryCodes: MfaRecoveryCodes;
        MfaDisableRequest: MfaDisableRequest;
        PasswordResetRequest: PasswordResetRequest;
        PasswordChangeRequest: PasswordChangeRequest;
        Me: Me;
        EmailChangeRequest: EmailChangeRequest;
        AccountDeletionRequest: AccountDeletionRequest;
        MeUpdate: MeUpdate;
        AddressInput: AddressInput;
        Address: Address;
        CompanyInput: CompanyInput;
        Notification: Notification;
        NotificationReadRequest: NotificationReadRequest;
        PointEntry: PointEntry;
        PointAccount: PointAccount;
        LoyaltyRules: LoyaltyRules;
        QuotePoints: QuotePoints;
        CartItemInput: CartItemInput;
        CartItemPatch: CartItemPatch;
        LineIssue: LineIssue;
        CartLine: CartLine;
        Cart: Cart;
        ShippingAddress: ShippingAddress;
        QuoteRequest: QuoteRequest;
        PaymentOption: PaymentOption;
        CouponResult: CouponResult;
        Totals: Totals;
        Quote: Quote;
        PickupLocation: PickupLocation;
        InvoiceInput: InvoiceInput;
        CreateOrderRequest: CreateOrderRequest;
        PaymentAction: PaymentAction;
        BankAccount: BankAccount;
        OrderCreated: OrderCreated;
        OrderItem: OrderItem;
        TimelineEntry: TimelineEntry;
        ShipmentInfo: ShipmentInfo;
        PaymentInfo: PaymentInfo;
        Order: Order;
        OrderSummary: OrderSummary;
        OrderLookupRequest: OrderLookupRequest;
        OrderLookupResult: OrderLookupResult;
        CreatePaymentRequest: CreatePaymentRequest;
        PaymentStatusResult: PaymentStatusResult;
        InvoiceInfo: InvoiceInfo;
        InvoiceIssued: InvoiceIssued;
        CancelRequest: CancelRequest;
        CancelResult: CancelResult;
        ReturnItemInput: ReturnItemInput;
        CreateReturnRequest: CreateReturnRequest;
        ReturnItem: ReturnItem;
        Return: Return;
        CreateTicketRequest: CreateTicketRequest;
        TicketMessage: TicketMessage;
        Ticket: Ticket;
        TicketSummary: TicketSummary;
        MessageInput: MessageInput;
        Review: Review;
        CreateReviewRequest: CreateReviewRequest;
        Question: Question;
        Answer: Answer;
        QuestionInput: QuestionInput;
        AdminQuestion: AdminQuestion;
        AdminAnswer: AdminAnswer;
        QuestionPatch: QuestionPatch;
        ArticleSummary: ArticleSummary;
        Article: Article;
        Banner: Banner;
        StockAlertRequest: StockAlertRequest;
        FlashSale: FlashSale;
        FlashSaleItem: FlashSaleItem;
        BomLine: BomLine;
        Bom: Bom;
        BomSummary: BomSummary;
        BomLinePatch: BomLinePatch;
        VnpayIpnReply: VnpayIpnReply;
        SepayReply: SepayReply;
        SepayWebhook: SepayWebhook;
        MomoIpn: MomoIpn;
        OpeningStock: OpeningStock;
        AdminPriceTier: AdminPriceTier;
        AdminVariantInput: AdminVariantInput;
        SpecInput: SpecInput;
        ImageInput: ImageInput;
        AdminProductInput: AdminProductInput;
        AdminVariant: AdminVariant;
        AdminProduct: AdminProduct;
        AdminProductRow: AdminProductRow;
        BulkProductPatch: BulkProductPatch;
        ImageNamesRequest: ImageNamesRequest;
        ImageMatch: ImageMatch;
        BulkItemResult: BulkItemResult;
        BulkResult: BulkResult;
        CategoryInput: CategoryInput;
        BrandInput: BrandInput;
        SpecDefInput: SpecDefInput;
        CategorySpecInput: CategorySpecInput;
        CategorySpecsRequest: CategorySpecsRequest;
        TaxRate: TaxRate;
        TaxClass: TaxClass;
        UploadSignatureRequest: UploadSignatureRequest;
        UploadSignature: UploadSignature;
        CustomerGroup: CustomerGroup;
        CustomerGroupInput: CustomerGroupInput;
        ImportJob: ImportJob;
        CellError: CellError;
        ImportRow: ImportRow;
        WarehouseInput: WarehouseInput;
        Warehouse: Warehouse;
        InventoryRow: InventoryRow;
        InventoryPatch: InventoryPatch;
        StockItem: StockItem;
        StockLookupRequest: StockLookupRequest;
        Movement: Movement;
        SupplierInput: SupplierInput;
        Supplier: Supplier;
        StockDocItem: StockDocItem;
        StockDocInput: StockDocInput;
        StockDocLine: StockDocLine;
        StockDoc: StockDoc;
        StockDocRow: StockDocRow;
        AdminOrderRow: AdminOrderRow;
        AdminPayment: AdminPayment;
        Refund: Refund;
        AdminOrder: AdminOrder;
        AdminOrderPatch: AdminOrderPatch;
        AdminCreateOrder: AdminCreateOrder;
        TransitionRequest: TransitionRequest;
        BulkTransitionRequest: BulkTransitionRequest;
        CreateShipmentRequest: CreateShipmentRequest;
        Shipment: Shipment;
        CodSettlementRequest: CodSettlementRequest;
        ManualRefundConfirm: ManualRefundConfirm;
        CancelRefundRequest: CancelRefundRequest;
        PaymentRejection: PaymentRejection;
        ManualPaymentConfirm: ManualPaymentConfirm;
        BankTransaction: BankTransaction;
        BankMatchRequest: BankMatchRequest;
        ShippingRate: ShippingRate;
        ShippingRatesRequest: ShippingRatesRequest;
        CreateRefundRequest: CreateRefundRequest;
        ReturnDecision: ReturnDecision;
        ReturnReceiptItem: ReturnReceiptItem;
        ReturnReceipt: ReturnReceipt;
        CouponInput: CouponInput;
        Coupon: Coupon;
        PublicCoupon: PublicCoupon;
        CustomerRow: CustomerRow;
        CustomerPatch: CustomerPatch;
        StaffInput: StaffInput;
        Staff: Staff;
        StaffPatch: StaffPatch;
        Role: Role;
        Permission: Permission;
        RolePermissionsRequest: RolePermissionsRequest;
        PolicyInput: PolicyInput;
        AuditLog: AuditLog;
        AdminTicketRow: AdminTicketRow;
        AdminTicket: AdminTicket;
        TicketPatch: TicketPatch;
        DashboardTodo: DashboardTodo;
        Metric: Metric;
        DashboardSummary: DashboardSummary;
        RevenuePoint: RevenuePoint;
        TopProduct: TopProduct;
        PaymentShare: PaymentShare;
        RevenueRow: RevenueRow;
        RevenueReport: RevenueReport;
        ProductTrend: ProductTrend;
        ProductTrends: ProductTrends;
        IdleItem: IdleItem;
        InventoryReport: InventoryReport;
        CustomerMonth: CustomerMonth;
        CustomerReport: CustomerReport;
        ReturnReasonCount: ReturnReasonCount;
        OrderHour: OrderHour;
        OrderReport: OrderReport;
        CouponRow: CouponRow;
        CouponReport: CouponReport;
        ProductRelation: ProductRelation;
        RelatedProduct: RelatedProduct;
        Tag: Tag;
        RelationsRequest: RelationsRequest;
        TagsRequest: TagsRequest;
        BundleItem: BundleItem;
        BundlePart: BundlePart;
        BundleRequest: BundleRequest;
        RedirectInput: RedirectInput;
        Redirect: Redirect;
        RedirectTarget: RedirectTarget;
        ArticleCategory: ArticleCategory;
        ArticleCategoryInput: ArticleCategoryInput;
        AdminArticleRow: AdminArticleRow;
        AdminReview: AdminReview;
        ReviewModeration: ReviewModeration;
        ArticleInput: ArticleInput;
        BannerInput: BannerInput;
        AdminArticle: AdminArticle;
        AdminBanner: AdminBanner;
        FlashSaleItemInput: FlashSaleItemInput;
        FlashSaleInput: FlashSaleInput;
        PointAdjustment: PointAdjustment;
        AdminCategory: AdminCategory;
        AdminBrand: AdminBrand;
    };
    responses: {
        /** @description Dữ liệu gửi lên sai, xem `error.fields` để biết từng ô */
        E400: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "success": false,
                 *       "error": {
                 *         "code": "VALIDATION_FAILED",
                 *         "message": "Dữ liệu chưa hợp lệ",
                 *         "fields": [
                 *           {
                 *             "field": "customerPhone",
                 *             "message": "Số điện thoại không đúng"
                 *           }
                 *         ],
                 *         "details": null
                 *       },
                 *       "traceId": "9f1c2a"
                 *     }
                 */
                "application/json": ErrorResponse;
            };
        };
        /** @description Chưa đăng nhập, phiên hết hạn hoặc đã bị đăng xuất */
        E401: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "success": false,
                 *       "error": {
                 *         "code": "UNAUTHENTICATED",
                 *         "message": "Bạn cần đăng nhập",
                 *         "fields": [],
                 *         "details": null
                 *       },
                 *       "traceId": "9f1c2a"
                 *     }
                 */
                "application/json": ErrorResponse;
            };
        };
        /** @description Không có quyền */
        E403: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "success": false,
                 *       "error": {
                 *         "code": "FORBIDDEN",
                 *         "message": "Bạn không có quyền làm việc này",
                 *         "fields": [],
                 *         "details": null
                 *       },
                 *       "traceId": "9f1c2a"
                 *     }
                 */
                "application/json": ErrorResponse;
            };
        };
        /** @description Không tìm thấy, hoặc không thuộc về bạn */
        E404: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "success": false,
                 *       "error": {
                 *         "code": "NOT_FOUND",
                 *         "message": "Không tìm thấy",
                 *         "fields": [],
                 *         "details": null
                 *       },
                 *       "traceId": "9f1c2a"
                 *     }
                 */
                "application/json": ErrorResponse;
            };
        };
        /** @description Xung đột với trạng thái hiện tại: hết hàng, giá đổi, trùng mã, người khác đã sửa */
        E409: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "success": false,
                 *       "error": {
                 *         "code": "OUT_OF_STOCK",
                 *         "message": "TR-2N2222 chỉ còn 40 cái",
                 *         "fields": [],
                 *         "details": {
                 *           "variantId": 15,
                 *           "available": 40
                 *         }
                 *       },
                 *       "traceId": "9f1c2a"
                 *     }
                 */
                "application/json": ErrorResponse;
            };
        };
        /** @description File quá lớn */
        E413: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "success": false,
                 *       "error": {
                 *         "code": "FILE_TOO_LARGE",
                 *         "message": "File quá lớn, tối đa 5MB",
                 *         "fields": [],
                 *         "details": {
                 *           "maxBytes": 5242880
                 *         }
                 *       },
                 *       "traceId": "9f1c2a"
                 *     }
                 */
                "application/json": ErrorResponse;
            };
        };
        /** @description Cùng Idempotency-Key nhưng nội dung khác, hoặc số tiền không hợp lệ */
        E422: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "success": false,
                 *       "error": {
                 *         "code": "IDEMPOTENCY_MISMATCH",
                 *         "message": "Yêu cầu này đã được gửi với nội dung khác",
                 *         "fields": [],
                 *         "details": null
                 *       },
                 *       "traceId": "9f1c2a"
                 *     }
                 */
                "application/json": ErrorResponse;
            };
        };
        /** @description Gọi quá nhiều, xem header Retry-After */
        E429: {
            headers: {
                /** @description Số giây cần đợi */
                "Retry-After"?: number;
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "success": false,
                 *       "error": {
                 *         "code": "RATE_LIMITED",
                 *         "message": "Bạn thao tác quá nhanh, thử lại sau 60 giây",
                 *         "fields": [],
                 *         "details": {
                 *           "retryAfterSeconds": 60
                 *         }
                 *       },
                 *       "traceId": "9f1c2a"
                 *     }
                 */
                "application/json": ErrorResponse;
            };
        };
        /** @description Cổng thanh toán, hãng vận chuyển, Redis hoặc nơi lưu ảnh không phản hồi */
        E503: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "success": false,
                 *       "error": {
                 *         "code": "GATEWAY_UNAVAILABLE",
                 *         "message": "Cổng thanh toán đang bận, bạn chọn cách khác nhé",
                 *         "fields": [],
                 *         "details": null
                 *       },
                 *       "traceId": "9f1c2a"
                 *     }
                 */
                "application/json": ErrorResponse;
            };
        };
    };
    parameters: {
        /**
         * @description Đem so với kỳ nào. `PREVIOUS` là kỳ liền trước, `LAST_YEAR` là cùng những ngày của năm trước
         * @example LAST_YEAR
         */
        Compare: "PREVIOUS" | "LAST_YEAR";
        /**
         * @description Bắt đầu từ 1
         * @example 1
         */
        Page: number;
        /**
         * @description Số dòng mỗi trang, tối đa 100
         * @example 24
         */
        Size: number;
        /**
         * @description Lấy từ `meta.nextCursor` của lần trước, lần đầu bỏ trống
         * @example eyJpZCI6OTg3fQ
         */
        Cursor: string;
        /**
         * @description Số dòng mỗi lần tải, tối đa 100
         * @example 50
         */
        Limit: number;
        /**
         * @description UUID do frontend sinh một lần cho mỗi ý định. Gửi lại cùng key thì nhận lại kết quả cũ
         * @example 5b0c2f8e-7a31-4d5f-9c1e-0a6b3d2f4e18
         */
        IdempotencyKey: string;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getStore: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: StoreInfo;
                        meta: null;
                    };
                };
            };
        };
    };
    listProvinces: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Province[];
                        meta: null;
                    };
                };
            };
        };
    };
    listWards: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã tỉnh/thành
                 * @example 1
                 */
                provinceId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Ward[];
                        meta: null;
                    };
                };
            };
            404: components["responses"]["E404"];
        };
    };
    getPolicy: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Loại chính sách, ví dụ `TERMS`, `PRIVACY`, `RETURN`
                 * @example TERMS
                 */
                type: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Policy;
                        meta: null;
                    };
                };
            };
            404: components["responses"]["E404"];
        };
    };
    listPickupLocations: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: PickupLocation[];
                        meta: null;
                    };
                };
            };
        };
    };
    resolveRedirect: {
        parameters: {
            query: {
                /**
                 * @description Đường dẫn cũ
                 * @example /san-pham/2n2222
                 */
                path: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: RedirectTarget;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            404: components["responses"]["E404"];
        };
    };
    getCategoryTree: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CategoryNode[];
                        meta: null;
                    };
                };
            };
        };
    };
    getCategory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Slug danh mục
                 * @example transistor
                 */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CategoryDetail;
                        meta: null;
                    };
                };
            };
            404: components["responses"]["E404"];
        };
    };
    listBrands: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Brand[];
                        meta: null;
                    };
                };
            };
        };
    };
    listProducts: {
        parameters: {
            query?: {
                /**
                 * @description Slug danh mục, gồm cả danh mục con
                 * @example transistor
                 */
                category?: string;
                /**
                 * @description Slug thương hiệu, nhiều giá trị cách nhau bằng dấu phẩy
                 * @example onsemi
                 */
                brand?: string;
                /**
                 * @description Slug của nhãn
                 * @example ban-chay
                 */
                tag?: string;
                /**
                 * @description Từ khoá, không dấu vẫn tìm được
                 * @example 2n2222
                 */
                q?: string;
                /**
                 * @description Giá thấp nhất
                 * @example 1000
                 */
                minPrice?: number;
                /**
                 * @description Giá cao nhất
                 * @example 5000
                 */
                maxPrice?: number;
                /**
                 * @description Chỉ lấy hàng còn
                 * @example true
                 */
                inStock?: boolean;
                /**
                 * @description Chỉ lấy hàng đang giảm, là hàng có ít nhất một loại đang bán mà giá niêm yết cao hơn giá bán
                 * @example true
                 */
                discounted?: boolean;
                /**
                 * @description Lọc theo thông số, dạng `mã:giá trị`, lặp lại được. Khoảng số: `spec=dien_ap:3.3..5`, bỏ trống một đầu được. Sản phẩm khớp khi khoảng của nó **chạm** khoảng này: IC 2.7–5.5 V khớp với `3.3..5`. Cùng mã là HOẶC (`spec=dong_goi:DIP&spec=dong_goi:SMD`), khác mã là VÀ. Tối đa 10 mã khác nhau, 30 lựa chọn
                 * @example [
                 *       "dong_toi_da:600"
                 *     ]
                 */
                spec?: string[];
                /**
                 * @description Mặc định relevance nếu có q, ngược lại newest
                 * @example relevance
                 */
                sort?: "relevance" | "newest" | "bestselling" | "price" | "-price";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ProductCard[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
        };
    };
    getProductFacets: {
        parameters: {
            query?: {
                /**
                 * @description Slug danh mục, gồm cả danh mục con
                 * @example transistor
                 */
                category?: string;
                /**
                 * @description Slug thương hiệu, nhiều giá trị cách nhau bằng dấu phẩy
                 * @example onsemi
                 */
                brand?: string;
                /**
                 * @description Slug của nhãn
                 * @example ban-chay
                 */
                tag?: string;
                /**
                 * @description Từ khoá, không dấu vẫn tìm được
                 * @example 2n2222
                 */
                q?: string;
                /**
                 * @description Giá thấp nhất
                 * @example 1000
                 */
                minPrice?: number;
                /**
                 * @description Giá cao nhất
                 * @example 5000
                 */
                maxPrice?: number;
                /**
                 * @description Chỉ lấy hàng còn
                 * @example true
                 */
                inStock?: boolean;
                /**
                 * @description Chỉ lấy hàng đang giảm, là hàng có ít nhất một loại đang bán mà giá niêm yết cao hơn giá bán
                 * @example true
                 */
                discounted?: boolean;
                /**
                 * @description Lọc theo thông số, dạng `mã:giá trị`, lặp lại được. Khoảng số: `spec=dien_ap:3.3..5`, bỏ trống một đầu được. Sản phẩm khớp khi khoảng của nó **chạm** khoảng này: IC 2.7–5.5 V khớp với `3.3..5`. Cùng mã là HOẶC (`spec=dong_goi:DIP&spec=dong_goi:SMD`), khác mã là VÀ. Tối đa 10 mã khác nhau, 30 lựa chọn
                 * @example [
                 *       "dong_toi_da:600"
                 *     ]
                 */
                spec?: string[];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": [
                     *         {
                     *           "code": "dong_goi",
                     *           "name": "Đóng gói",
                     *           "type": "OPTIONS",
                     *           "unit": null,
                     *           "options": [
                     *             {
                     *               "value": "TO-92",
                     *               "label": "TO-92",
                     *               "count": 12
                     *             },
                     *             {
                     *               "value": "SOT-23",
                     *               "label": "SOT-23",
                     *               "count": 8
                     *             }
                     *           ],
                     *           "min": null,
                     *           "max": null
                     *         },
                     *         {
                     *           "code": "dong_toi_da",
                     *           "name": "Dòng tối đa",
                     *           "type": "RANGE",
                     *           "unit": "mA",
                     *           "options": [],
                     *           "min": 100,
                     *           "max": 3000
                     *         }
                     *       ],
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Facet[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
        };
    };
    getProduct: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Slug sản phẩm
                 * @example transistor-2n2222-npn
                 */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ProductDetail;
                        meta: null;
                    };
                };
            };
            404: components["responses"]["E404"];
        };
    };
    listSitemapProducts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: SitemapEntry[];
                        meta: null;
                    };
                };
            };
        };
    };
    getVariantOffers: {
        parameters: {
            query: {
                /**
                 * @description Tối đa 100 mã biến thể, cách nhau bằng dấu phẩy
                 * @example 15,88
                 */
                ids: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: VariantOffer[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
        };
    };
    suggest: {
        parameters: {
            query: {
                /**
                 * @description Ít nhất 2 ký tự
                 * @example 2n2222
                 */
                q: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Suggestion;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            429: components["responses"]["E429"];
        };
    };
    listRelatedProducts: {
        parameters: {
            query?: {
                /**
                 * @description Loại liên quan, bỏ trống là lấy cả hai, hàng thay thế trước
                 * @example ALTERNATIVE
                 */
                type?: "ALTERNATIVE" | "ACCESSORY";
            };
            header?: never;
            path: {
                /**
                 * @description Slug sản phẩm
                 * @example transistor-2n2222-npn
                 */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ProductCard[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            404: components["responses"]["E404"];
        };
    };
    listReviews: {
        parameters: {
            query?: {
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path: {
                /**
                 * @description Slug sản phẩm
                 * @example transistor-2n2222-npn
                 */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Review[];
                        meta: PageMeta;
                    };
                };
            };
            404: components["responses"]["E404"];
        };
    };
    listQuestions: {
        parameters: {
            query?: {
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path: {
                /**
                 * @description Slug sản phẩm
                 * @example transistor-2n2222-npn
                 */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Question[];
                        meta: PageMeta;
                    };
                };
            };
            404: components["responses"]["E404"];
        };
    };
    askQuestion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Slug sản phẩm
                 * @example transistor-2n2222-npn
                 */
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "content": "Con này thay được BC547 không?"
                 *     }
                 */
                "application/json": QuestionInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 61,
                     *         "authorName": "Anh",
                     *         "content": "Con này thay được BC547 không?",
                     *         "createdAt": "2026-12-25T03:00:00Z",
                     *         "answers": []
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Question;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
            429: components["responses"]["E429"];
        };
    };
    createStockAlert: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã biến thể
                 * @example 15
                 */
                variantId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": StockAlertRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            404: components["responses"]["E404"];
            429: components["responses"]["E429"];
        };
    };
    getCurrentFlashSale: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: FlashSale;
                        meta: null;
                    };
                };
            };
            404: components["responses"]["E404"];
        };
    };
    sendVerificationCode: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": VerificationRequest;
            };
        };
        responses: {
            /** @description Đã nhận, xử lý ở nền */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: VerificationSent;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    register: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": RegisterRequest;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: LoginResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": LoginRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: LoginResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    verifyMfa: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": MfaVerificationRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: LoginResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    startOauth: {
        parameters: {
            query?: {
                /**
                 * @description Đăng nhập xong thì mở trang nào. Chỉ nhận đường dẫn nội bộ
                 * @example /gio-hang
                 */
                returnTo?: string;
            };
            header?: never;
            path: {
                /**
                 * @description `google` hoặc `facebook`
                 * @example google
                 */
                provider: "google" | "facebook";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Chuyển trang, xem header Location */
            302: {
                headers: {
                    /** @description Trang sẽ mở */
                    Location?: string;
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["E400"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    oauthCallback: {
        parameters: {
            query?: {
                /**
                 * @description Mã để backend đổi lấy thông tin
                 * @example 4/0AbCd
                 */
                code?: string;
                /**
                 * @description Chuỗi chống giả mạo, phải khớp với lúc bắt đầu
                 * @example Zk3v9Qd1
                 */
                state?: string;
                /**
                 * @description Có khi khách bấm huỷ
                 * @example access_denied
                 */
                error?: string;
            };
            header?: never;
            path: {
                /**
                 * @description `google` hoặc `facebook`
                 * @example google
                 */
                provider: "google" | "facebook";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Chuyển trang, xem header Location */
            302: {
                headers: {
                    /** @description Trang sẽ mở */
                    Location?: string;
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getOauthProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: OauthProfile;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            503: components["responses"]["E503"];
        };
    };
    completeOauthProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": OauthProfileRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: LoginResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    refreshSession: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: RefreshResult;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            429: components["responses"]["E429"];
        };
    };
    logout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    resetPassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": PasswordResetRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    getMe: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Me;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    updateMe: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": MeUpdate;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Me;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            409: components["responses"]["E409"];
        };
    };
    deleteMe: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": AccountDeletionRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    changeEmail: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": EmailChangeRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Me;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    changePassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": PasswordChangeRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    listSessions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Session[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    revokeOtherSessions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: SessionsRevoked;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    revokeSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã phiên, lấy từ `GET /me/sessions`
                 * @example 3f2b8c1e-5a7d-4e90-9b1c-2d6f8a0e4c57
                 */
                sessionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    startMfaSetup: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": MfaSetupRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: MfaSetup;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    confirmMfaSetup: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": MfaConfirmRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: MfaRecoveryCodes;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    disableMfa: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": MfaDisableRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    unlinkOauthAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description `google` hoặc `facebook`
                 * @example google
                 */
                provider: "google" | "facebook";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    listAddresses: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Address[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    createAddress: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": AddressInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Address;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
        };
    };
    updateAddress: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã địa chỉ
                 * @example 21
                 */
                addressId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": AddressInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Address;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    deleteAddress: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã địa chỉ
                 * @example 21
                 */
                addressId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    listMyOrders: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo trạng thái
                 * @example PENDING_PAYMENT
                 */
                status?: "PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: OrderSummary[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
        };
    };
    listNotifications: {
        parameters: {
            query?: {
                /**
                 * @description Lấy từ `meta.nextCursor` của lần trước, lần đầu bỏ trống
                 * @example eyJpZCI6OTg3fQ
                 */
                cursor?: components["parameters"]["Cursor"];
                /**
                 * @description Số dòng mỗi lần tải, tối đa 100
                 * @example 50
                 */
                limit?: components["parameters"]["Limit"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Notification[];
                        meta: CursorMeta;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    markNotificationsRead: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": NotificationReadRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
        };
    };
    getMyCompany: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CompanyInput;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    saveMyCompany: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CompanyInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CompanyInput;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
        };
    };
    listWishlist: {
        parameters: {
            query?: {
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ProductCard[];
                        meta: PageMeta;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    listWishlistIds: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: number[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    addToWishlist: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã sản phẩm
                 * @example 15
                 */
                productId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    removeFromWishlist: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã sản phẩm
                 * @example 15
                 */
                productId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    getMyPoints: {
        parameters: {
            query?: {
                /**
                 * @description Trang tiếp theo
                 * @example eyJpZCI6OTg3fQ
                 */
                cursor?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: PointAccount;
                        meta: CursorMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
        };
    };
    createReview: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CreateReviewRequest;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 402,
                     *         "authorName": "Nguyễn Văn A",
                     *         "rating": 5,
                     *         "content": "Hàng đúng mô tả, giao nhanh.",
                     *         "imageUrls": [
                     *           "https://res.cloudinary.com/demo/image/upload/returns/1.jpg"
                     *         ],
                     *         "variantName": "TO-92",
                     *         "shopReply": null,
                     *         "createdAt": "2026-12-25T03:00:00Z"
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Review;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            409: components["responses"]["E409"];
        };
    };
    getCart: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Cart;
                        meta: null;
                    };
                };
            };
        };
    };
    addCartItem: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CartItemInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Cart;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
        };
    };
    removeCartItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã biến thể
                 * @example 15
                 */
                variantId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Cart;
                        meta: null;
                    };
                };
            };
        };
    };
    updateCartItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã biến thể
                 * @example 15
                 */
                variantId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CartItemPatch;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Cart;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    createQuote: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "items": [
                 *         {
                 *           "variantId": 15,
                 *           "quantity": 100
                 *         }
                 *       ],
                 *       "fulfillmentType": "DELIVERY",
                 *       "provinceId": 1,
                 *       "wardId": 11,
                 *       "couponCode": "CHAO10K",
                 *       "pointsToUse": 0
                 *     }
                 */
                "application/json": QuoteRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Quote;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            429: components["responses"]["E429"];
        };
    };
    createOrder: {
        parameters: {
            query?: never;
            header: {
                /**
                 * @description UUID do frontend sinh một lần cho mỗi ý định. Gửi lại cùng key thì nhận lại kết quả cũ
                 * @example 5b0c2f8e-7a31-4d5f-9c1e-0a6b3d2f4e18
                 */
                "Idempotency-Key": components["parameters"]["IdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CreateOrderRequest;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: OrderCreated;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            409: components["responses"]["E409"];
            422: components["responses"]["E422"];
            429: components["responses"]["E429"];
        };
    };
    lookupOrder: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": OrderLookupRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: OrderLookupResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            404: components["responses"]["E404"];
            429: components["responses"]["E429"];
        };
    };
    getOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Order;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    getPaymentStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: PaymentStatusResult;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    createPayment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CreatePaymentRequest;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "type": "REDIRECT",
                     *         "url": "https://test-payment.momo.vn/v2/gateway/pay?t=TU9NT1hYWFg",
                     *         "qrContent": null,
                     *         "bankAccount": null,
                     *         "expiresAt": "2026-12-25T03:15:00Z"
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: PaymentAction;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    cancelOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CancelRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CancelResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    reorder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Cart;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
            429: components["responses"]["E429"];
        };
    };
    listOrderReturns: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Return[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    createReturn: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CreateReturnRequest;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "code": "TH261228001",
                     *         "orderCode": "DH261225000001",
                     *         "customerName": "Trần Bình",
                     *         "customerPhone": "0901234567",
                     *         "type": "RETURN",
                     *         "status": "REQUESTED",
                     *         "resolution": null,
                     *         "reason": "DEFECTIVE",
                     *         "description": "10 cái không dẫn điện",
                     *         "imageUrls": [
                     *           "https://res.cloudinary.com/demo/image/upload/returns/1.jpg"
                     *         ],
                     *         "items": [
                     *           {
                     *             "orderItemId": 301,
                     *             "sku": "TRA-2N2222",
                     *             "productName": "Transistor 2N2222 NPN",
                     *             "variantName": null,
                     *             "imageUrl": null,
                     *             "quantity": 10,
                     *             "receivedQuantity": 0,
                     *             "damagedQuantity": 0
                     *           }
                     *         ],
                     *         "refundAmount": 0,
                     *         "replacementOrderCode": null,
                     *         "staffNote": null,
                     *         "createdAt": "2026-12-25T03:00:00Z"
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Return;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    createUploadSignature: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": UploadSignatureRequest;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: UploadSignature;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            413: components["responses"]["E413"];
            429: components["responses"]["E429"];
            503: components["responses"]["E503"];
        };
    };
    listBoms: {
        parameters: {
            query?: {
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: BomSummary[];
                        meta: PageMeta;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    uploadBom: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** @description File cần tải lên */
                    file: Blob;
                };
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Bom;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            413: components["responses"]["E413"];
            429: components["responses"]["E429"];
        };
    };
    getBom: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã danh sách linh kiện
                 * @example 9
                 */
                bomId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Bom;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    deleteBom: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã danh sách linh kiện
                 * @example 9
                 */
                bomId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    updateBomLine: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã danh sách linh kiện
                 * @example 9
                 */
                bomId: number;
                /**
                 * @description Số thứ tự dòng
                 * @example 3
                 */
                lineNo: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": BomLinePatch;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: BomLine;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    addBomToCart: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã danh sách linh kiện
                 * @example 9
                 */
                bomId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Cart;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    listPublicCoupons: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: PublicCoupon[];
                        meta: null;
                    };
                };
            };
        };
    };
    createTicket: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CreateTicketRequest;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: TicketSummary;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            429: components["responses"]["E429"];
        };
    };
    listMyTickets: {
        parameters: {
            query?: {
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: TicketSummary[];
                        meta: PageMeta;
                    };
                };
            };
            401: components["responses"]["E401"];
        };
    };
    getMyTicket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã yêu cầu hỗ trợ
                 * @example HT261225001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Ticket;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
        };
    };
    replyMyTicket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã yêu cầu hỗ trợ
                 * @example HT261225001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": MessageInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: TicketMessage;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
        };
    };
    listArticles: {
        parameters: {
            query?: {
                /**
                 * @description Slug nhóm bài
                 * @example transistor
                 */
                category?: string;
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ArticleSummary[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
        };
    };
    getArticle: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Slug bài viết
                 * @example cach-chon-transistor
                 */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Article;
                        meta: null;
                    };
                };
            };
            404: components["responses"]["E404"];
        };
    };
    listBanners: {
        parameters: {
            query: {
                /**
                 * @description Vị trí
                 * @example HOME_HERO
                 */
                position: "HOME_HERO" | "HOME_SIDE" | "CATEGORY_TOP";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Banner[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
        };
    };
    vnpayIpn: {
        parameters: {
            query: {
                /**
                 * @description payments.merchant_ref
                 * @example DH261225000001P1
                 */
                vnp_TxnRef: string;
                /**
                 * @description Số tiền × 100
                 * @example 15700000
                 */
                vnp_Amount: string;
                /**
                 * @description Kết quả thanh toán, `00` là thành công
                 * @example 00
                 */
                vnp_ResponseCode: string;
                /**
                 * @description Trạng thái giao dịch, `00` là thành công
                 * @example 00
                 */
                vnp_TransactionStatus: string;
                /**
                 * @description Mã giao dịch phía VNPay
                 * @example 14422574
                 */
                vnp_TransactionNo?: string;
                /**
                 * @description HMAC-SHA512
                 * @example 9f1c2a7b
                 */
                vnp_SecureHash: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": VnpayIpnReply;
                };
            };
        };
    };
    momoIpn: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": MomoIpn;
            };
        };
        responses: {
            /** @description Thành công, không có nội dung */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["E400"];
        };
    };
    sepayWebhook: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": SepayWebhook;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": SepayReply;
                };
            };
            401: components["responses"]["E401"];
        };
    };
    ghnWebhook: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["E401"];
        };
    };
    adminListProducts: {
        parameters: {
            query?: {
                /**
                 * @description Tên, mã, SKU, mã NSX
                 * @example 2n2222
                 */
                q?: string;
                /**
                 * @description Mã danh mục
                 * @example 12
                 */
                categoryId?: number;
                /**
                 * @description Lọc theo trạng thái
                 * @example DRAFT
                 */
                status?: "DRAFT" | "ACTIVE" | "DISCONTINUED";
                /**
                 * @description Lọc hàng thiếu dữ liệu
                 * @example LOW_STOCK
                 */
                issue?: "LOW_STOCK" | "NO_IMAGE" | "NO_WEIGHT";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminProductRow[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateProduct: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "code": "2N2222",
                 *       "name": "Transistor 2N2222 NPN",
                 *       "slug": "transistor-2n2222-npn",
                 *       "categoryId": 12,
                 *       "brandId": 3,
                 *       "taxClassId": 1,
                 *       "unit": "cái",
                 *       "shortDescription": "Transistor NPN 40V 600mA, vỏ TO-92",
                 *       "descriptionHtml": "<p>Transistor NPN dùng cho mạch khuếch đại và đóng cắt.</p>",
                 *       "searchKeywords": "2n2222a npn to92",
                 *       "warrantyMonths": 0,
                 *       "originCountry": "CN",
                 *       "isRohs": true,
                 *       "lifecycleStatus": "ACTIVE",
                 *       "status": "ACTIVE",
                 *       "isFeatured": false,
                 *       "metaTitle": "Transistor 2N2222 NPN TO-92",
                 *       "metaDescription": "Mua transistor 2N2222, có giá sỉ từ 100 cái.",
                 *       "options": [
                 *         {
                 *           "name": "Kiểu chân",
                 *           "values": [
                 *             "TO-92"
                 *           ]
                 *         }
                 *       ],
                 *       "variants": [
                 *         {
                 *           "sku": "TR-2N2222",
                 *           "mpn": "2N2222ATA",
                 *           "barcode": "8930000000015",
                 *           "optionValues": [
                 *             "TO-92"
                 *           ],
                 *           "price": 1500,
                 *           "compareAtPrice": 2000,
                 *           "minOrderQty": 10,
                 *           "orderMultiple": 10,
                 *           "packaging": "Túi",
                 *           "packageQuantity": 100,
                 *           "weightGram": 1,
                 *           "lengthCm": 10,
                 *           "widthCm": 8,
                 *           "heightCm": 2,
                 *           "isActive": true,
                 *           "priceTiers": [
                 *             {
                 *               "customerGroupId": 1,
                 *               "minQuantity": 100,
                 *               "unitPrice": 1370
                 *             }
                 *           ],
                 *           "openingStock": {
                 *             "warehouseId": 1,
                 *             "quantity": 100,
                 *             "unitCost": 800
                 *           }
                 *         }
                 *       ],
                 *       "specs": [
                 *         {
                 *           "specId": 4,
                 *           "displayText": "600 mA",
                 *           "numMin": 600,
                 *           "numMax": 600
                 *         }
                 *       ],
                 *       "images": [
                 *         {
                 *           "url": "https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg",
                 *           "alt": "Transistor 2N2222 vỏ TO-92",
                 *           "variantSku": "TR-2N2222",
                 *           "sortOrder": 1
                 *         }
                 *       ],
                 *       "documents": [
                 *         {
                 *           "type": "DATASHEET",
                 *           "title": "Datasheet 2N2222",
                 *           "url": "https://res.cloudinary.com/demo/image/upload/documents/2n2222.pdf"
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": AdminProductInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminProduct;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminBulkUpdateProducts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "ids": [
                 *         15,
                 *         88
                 *       ],
                 *       "categoryId": 12
                 *     }
                 */
                "application/json": BulkProductPatch;
            };
        };
        responses: {
            /** @description Kết quả từng phần tử */
            207: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "succeeded": 1,
                     *         "failed": 1,
                     *         "results": [
                     *           {
                     *             "key": "15",
                     *             "success": true,
                     *             "code": null,
                     *             "message": null
                     *           },
                     *           {
                     *             "key": "88",
                     *             "success": false,
                     *             "code": "NOT_FOUND",
                     *             "message": "Sản phẩm không còn tồn tại"
                     *           }
                     *         ]
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: BulkResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminGetProduct: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã sản phẩm
                 * @example 15
                 */
                productId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminProduct;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminUpdateProduct: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã sản phẩm
                 * @example 15
                 */
                productId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "code": "2N2222",
                 *       "name": "Transistor 2N2222 NPN",
                 *       "slug": "transistor-2n2222-npn",
                 *       "categoryId": 12,
                 *       "brandId": 3,
                 *       "taxClassId": 1,
                 *       "unit": "cái",
                 *       "shortDescription": "Transistor NPN 40V 600mA, vỏ TO-92",
                 *       "descriptionHtml": "<p>Transistor NPN dùng cho mạch khuếch đại và đóng cắt.</p>",
                 *       "searchKeywords": "2n2222a npn to92",
                 *       "warrantyMonths": 0,
                 *       "originCountry": "CN",
                 *       "isRohs": true,
                 *       "lifecycleStatus": "ACTIVE",
                 *       "status": "ACTIVE",
                 *       "isFeatured": false,
                 *       "metaTitle": "Transistor 2N2222 NPN TO-92",
                 *       "metaDescription": "Mua transistor 2N2222, có giá sỉ từ 100 cái.",
                 *       "options": [
                 *         {
                 *           "name": "Kiểu chân",
                 *           "values": [
                 *             "TO-92"
                 *           ]
                 *         }
                 *       ],
                 *       "variants": [
                 *         {
                 *           "id": 15,
                 *           "sku": "TR-2N2222",
                 *           "mpn": "2N2222ATA",
                 *           "barcode": "8930000000015",
                 *           "optionValues": [
                 *             "TO-92"
                 *           ],
                 *           "price": 1500,
                 *           "compareAtPrice": 2000,
                 *           "minOrderQty": 10,
                 *           "orderMultiple": 10,
                 *           "packaging": "Túi",
                 *           "packageQuantity": 100,
                 *           "weightGram": 1,
                 *           "lengthCm": 10,
                 *           "widthCm": 8,
                 *           "heightCm": 2,
                 *           "isActive": true,
                 *           "priceTiers": [
                 *             {
                 *               "customerGroupId": 1,
                 *               "minQuantity": 100,
                 *               "unitPrice": 1370
                 *             }
                 *           ]
                 *         }
                 *       ],
                 *       "specs": [
                 *         {
                 *           "specId": 4,
                 *           "displayText": "600 mA",
                 *           "numMin": 600,
                 *           "numMax": 600
                 *         }
                 *       ],
                 *       "images": [
                 *         {
                 *           "url": "https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg",
                 *           "alt": "Transistor 2N2222 vỏ TO-92",
                 *           "variantSku": "TR-2N2222",
                 *           "sortOrder": 1
                 *         }
                 *       ],
                 *       "documents": [
                 *         {
                 *           "type": "DATASHEET",
                 *           "title": "Datasheet 2N2222",
                 *           "url": "https://res.cloudinary.com/demo/image/upload/documents/2n2222.pdf"
                 *         }
                 *       ],
                 *       "version": 3
                 *     }
                 */
                "application/json": AdminProductInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminProduct;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminDeleteProduct: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã sản phẩm
                 * @example 15
                 */
                productId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminSetRelations: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã sản phẩm
                 * @example 15
                 */
                productId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": RelationsRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: RelatedProduct[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminSetTags: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã sản phẩm
                 * @example 15
                 */
                productId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": TagsRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": [
                     *         "ban-chay"
                     *       ],
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: string[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminSetBundle: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã sản phẩm
                 * @example 15
                 */
                productId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": BundleRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: BundlePart[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListCategories: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminCategory[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateCategory: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CategoryInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminCategory;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminUpdateCategory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã danh mục
                 * @example 12
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CategoryInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminCategory;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminDeleteCategory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã danh mục
                 * @example 12
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListBrands: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminBrand[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateBrand: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": BrandInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminBrand;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminUpdateBrand: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã thương hiệu
                 * @example 3
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": BrandInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminBrand;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminDeleteBrand: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã thương hiệu
                 * @example 3
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminGetCategorySpecs: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã danh mục
                 * @example 12
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: SpecDef[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminSetCategorySpecs: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã danh mục
                 * @example 12
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CategorySpecsRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: SpecDef[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListSpecs: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: SpecDef[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateSpec: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": SpecDefInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: SpecDef;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminUpdateSpec: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã thông số
                 * @example 4
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": SpecDefInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: SpecDef;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListTaxClasses: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: TaxClass[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminAddTaxRate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã nhóm thuế
                 * @example 1
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": TaxRate;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: TaxClass;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    downloadImportTemplate: {
        parameters: {
            query?: {
                /**
                 * @description Danh mục để sinh cột TS_
                 * @example 12
                 */
                categoryId?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    listImports: {
        parameters: {
            query?: {
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ImportJob[];
                        meta: PageMeta;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    createImport: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** @description File `.xlsx`, tối đa 5MB */
                    file: Blob;
                    /**
                     * @description `PRODUCT` sản phẩm. Nhập phiếu mua hàng bằng Excel để sau
                     * @example PRODUCT
                     * @enum {string}
                     */
                    type: "PRODUCT";
                    /**
                     * @description `CREATE_ONLY` chỉ thêm mới, SKU đã có thì bỏ qua. `UPSERT` có rồi thì cập nhật
                     * @example CREATE_ONLY
                     * @enum {string}
                     */
                    mode: "CREATE_ONLY" | "UPSERT";
                    /**
                     * Format: int64
                     * @description Kho nhận tồn đầu kỳ. Bắt buộc khi file có điền cột Tồn đầu kỳ
                     * @example 1
                     */
                    warehouseId?: number;
                };
            };
        };
        responses: {
            /** @description Đã nhận, xử lý ở nền */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 44,
                     *         "type": "PRODUCT",
                     *         "mode": "UPSERT",
                     *         "warehouseId": 1,
                     *         "fileName": "san-pham-thang-12.xlsx",
                     *         "status": "UPLOADED",
                     *         "failureReason": null,
                     *         "totalRows": 0,
                     *         "processedRows": 0,
                     *         "errorRows": 0,
                     *         "createdCount": 0,
                     *         "updatedCount": 0,
                     *         "duplicateOfJobId": null,
                     *         "createdBy": "Trần Thị B",
                     *         "createdAt": "2026-12-25T03:00:00Z",
                     *         "finishedAt": null
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ImportJob;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            413: components["responses"]["E413"];
        };
    };
    getImport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lần nhập
                 * @example 44
                 */
                importId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ImportJob;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    cancelImport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lần nhập
                 * @example 44
                 */
                importId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    listImportRows: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo trạng thái
                 * @example PENDING
                 */
                status?: "PENDING" | "INVALID" | "DONE" | "FAILED";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path: {
                /**
                 * @description Mã lần nhập
                 * @example 44
                 */
                importId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ImportRow[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    downloadImportErrors: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lần nhập
                 * @example 44
                 */
                importId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    confirmImport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lần nhập
                 * @example 44
                 */
                importId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Đã nhận, xử lý ở nền */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ImportJob;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    exportProducts: {
        parameters: {
            query?: {
                /**
                 * @description Mã danh mục
                 * @example 12
                 */
                categoryId?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    bulkUploadImages: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** @description Từ 1 tới 50 ảnh */
                    files: Blob[];
                };
            };
        };
        responses: {
            /** @description Kết quả từng phần tử */
            207: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "succeeded": 1,
                     *         "failed": 1,
                     *         "results": [
                     *           {
                     *             "key": "DT-14W-1K.jpg",
                     *             "success": true,
                     *             "code": null,
                     *             "message": null
                     *           },
                     *           {
                     *             "key": "DT-14W-2K.jpg",
                     *             "success": false,
                     *             "code": "NOT_FOUND",
                     *             "message": "Không có SKU này"
                     *           }
                     *         ]
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: BulkResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            413: components["responses"]["E413"];
            503: components["responses"]["E503"];
        };
    };
    previewBulkImages: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ImageNamesRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ImageMatch[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminListWarehouses: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Warehouse[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateWarehouse: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": WarehouseInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Warehouse;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminUpdateWarehouse: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã kho
                 * @example 1
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": WarehouseInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Warehouse;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListSuppliers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Supplier[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateSupplier: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": SupplierInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Supplier;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminUpdateSupplier: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã nhà cung cấp
                 * @example 1
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": SupplierInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Supplier;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListInventory: {
        parameters: {
            query?: {
                /**
                 * @description SKU, tên
                 * @example 2n2222
                 */
                q?: string;
                /**
                 * @description Mã kho
                 * @example 1
                 */
                warehouseId?: number;
                /**
                 * @description Chỉ hàng sắp hết
                 * @example true
                 */
                lowStock?: boolean;
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: InventoryRow[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminFindStockItems: {
        parameters: {
            query: {
                /**
                 * @description SKU, mã vạch, tên
                 * @example 2n2222
                 */
                q: string;
                /**
                 * @description Số tồn và vị trí kệ lấy ở kho này
                 * @example 1
                 */
                warehouseId: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: StockItem[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminLookupStockItems: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": StockLookupRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: StockItem[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminUpdateInventory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã biến thể
                 * @example 15
                 */
                variantId: number;
                /**
                 * @description Mã kho
                 * @example 1
                 */
                warehouseId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": InventoryPatch;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: InventoryRow;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListMovements: {
        parameters: {
            query?: {
                /**
                 * @description Mã kho
                 * @example 1
                 */
                warehouseId?: number;
                /**
                 * @description Lấy từ `meta.nextCursor` của lần trước, lần đầu bỏ trống
                 * @example eyJpZCI6OTg3fQ
                 */
                cursor?: components["parameters"]["Cursor"];
                /**
                 * @description Số dòng mỗi lần tải, tối đa 100
                 * @example 50
                 */
                limit?: components["parameters"]["Limit"];
            };
            header?: never;
            path: {
                /**
                 * @description Mã biến thể
                 * @example 15
                 */
                variantId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Movement[];
                        meta: CursorMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListStockDocs: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo loại phiếu
                 * @example OPENING
                 */
                type?: "OPENING" | "PURCHASE" | "TRANSFER" | "STOCKTAKE" | "DISPOSAL";
                /**
                 * @description Lọc theo trạng thái
                 * @example DRAFT
                 */
                status?: "DRAFT" | "COMPLETED" | "CANCELLED";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: StockDocRow[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateStockDoc: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": StockDocInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 71,
                     *         "code": "PN-000071",
                     *         "type": "PURCHASE",
                     *         "status": "DRAFT",
                     *         "warehouseId": 1,
                     *         "warehouseCode": "HN01",
                     *         "toWarehouseId": null,
                     *         "toWarehouseCode": null,
                     *         "supplierId": 1,
                     *         "supplierName": "Nhà cung cấp A",
                     *         "supplierInvoice": "HD-0098",
                     *         "totalAmount": 400000,
                     *         "expectedAt": "2026-12-30",
                     *         "note": "Hàng về đợt 12",
                     *         "items": [
                     *           {
                     *             "variantId": 15,
                     *             "sku": "TR-2N2222",
                     *             "productName": "Transistor 2N2222 NPN",
                     *             "variantName": "TO-92",
                     *             "quantity": 500,
                     *             "systemQty": null,
                     *             "unitCost": 800
                     *           }
                     *         ],
                     *         "createdBy": "Trần Thị B",
                     *         "completedBy": null,
                     *         "createdAt": "2026-12-25T03:00:00Z",
                     *         "completedAt": null
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: StockDoc;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminGetStockDoc: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã phiếu kho
                 * @example 71
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: StockDoc;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminUpdateStockDoc: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã phiếu kho
                 * @example 71
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "type": "PURCHASE",
                 *       "warehouseId": 1,
                 *       "supplierId": 1,
                 *       "supplierInvoice": "HD-0098",
                 *       "expectedAt": "2026-12-30",
                 *       "note": "Hàng về đợt 12",
                 *       "items": [
                 *         {
                 *           "variantId": 15,
                 *           "quantity": 500,
                 *           "unitCost": 800
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": StockDocInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 71,
                     *         "code": "PN-000071",
                     *         "type": "PURCHASE",
                     *         "status": "DRAFT",
                     *         "warehouseId": 1,
                     *         "warehouseCode": "HN01",
                     *         "toWarehouseId": null,
                     *         "toWarehouseCode": null,
                     *         "supplierId": 1,
                     *         "supplierName": "Nhà cung cấp A",
                     *         "supplierInvoice": "HD-0098",
                     *         "totalAmount": 400000,
                     *         "expectedAt": "2026-12-30",
                     *         "note": "Hàng về đợt 12",
                     *         "items": [
                     *           {
                     *             "variantId": 15,
                     *             "sku": "TR-2N2222",
                     *             "productName": "Transistor 2N2222 NPN",
                     *             "variantName": "TO-92",
                     *             "quantity": 500,
                     *             "systemQty": null,
                     *             "unitCost": 800
                     *           }
                     *         ],
                     *         "createdBy": "Trần Thị B",
                     *         "completedBy": null,
                     *         "createdAt": "2026-12-25T03:00:00Z",
                     *         "completedAt": null
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: StockDoc;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminCompleteStockDoc: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã phiếu kho
                 * @example 71
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: StockDoc;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminCancelStockDoc: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã phiếu kho
                 * @example 71
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: StockDoc;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListOrders: {
        parameters: {
            query?: {
                /**
                 * @description Mã đơn, số điện thoại, tên
                 * @example 2n2222
                 */
                q?: string;
                /**
                 * @description Lọc theo trạng thái
                 * @example PENDING_PAYMENT
                 */
                status?: "PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
                /**
                 * @description Lọc theo tình trạng tiền
                 * @example UNPAID
                 */
                paymentStatus?: "UNPAID" | "PAID" | "PARTIALLY_REFUNDED" | "REFUNDED";
                /**
                 * @description Lọc theo cách thanh toán
                 * @example COD
                 */
                paymentMethod?: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
                /**
                 * @description Việc cần xử lý trên dashboard
                 * @example NEEDS_REFUND
                 */
                flag?: "NEEDS_REFUND" | "PAYMENT_REVIEW" | "DELIVERY_PROBLEM" | "CANCEL_REQUESTED" | "NEEDS_INVOICE";
                /**
                 * @description Chỉ lấy đơn của khách này
                 * @example 7
                 */
                customerId?: number;
                /**
                 * @description Từ ngày, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from?: string;
                /**
                 * @description Tới ngày, tính cả ngày này
                 * @example 2026-12-25
                 */
                to?: string;
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminOrderRow[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateOrder: {
        parameters: {
            query?: never;
            header: {
                /**
                 * @description UUID do frontend sinh một lần cho mỗi ý định. Gửi lại cùng key thì nhận lại kết quả cũ
                 * @example 5b0c2f8e-7a31-4d5f-9c1e-0a6b3d2f4e18
                 */
                "Idempotency-Key": components["parameters"]["IdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": AdminCreateOrder;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminOrder;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
            422: components["responses"]["E422"];
        };
    };
    adminGetOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminOrder;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminUpdateOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": AdminOrderPatch;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminOrder;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminTransitionOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "to": "CONFIRMED",
                 *       "version": 2
                 *     }
                 */
                "application/json": TransitionRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminOrder;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminBulkTransition: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": BulkTransitionRequest;
            };
        };
        responses: {
            /** @description Kết quả từng phần tử */
            207: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "succeeded": 1,
                     *         "failed": 1,
                     *         "results": [
                     *           {
                     *             "key": "DH261225000001",
                     *             "success": true,
                     *             "code": null,
                     *             "message": null
                     *           },
                     *           {
                     *             "key": "DH261225000002",
                     *             "success": false,
                     *             "code": "INVALID_TRANSITION",
                     *             "message": "Đơn đã bị huỷ"
                     *           }
                     *         ]
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: BulkResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateShipment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CreateShipmentRequest;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Shipment;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            503: components["responses"]["E503"];
        };
    };
    adminCancelShipment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã vận đơn
                 * @example 61
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Shipment;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            503: components["responses"]["E503"];
        };
    };
    adminRejectCancellation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListShipments: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo trạng thái
                 * @example CREATED
                 */
                status?: "CREATED" | "PICKED" | "IN_TRANSIT" | "DELIVERING" | "DELIVERED" | "FAILED" | "RETURNING" | "RETURNED" | "CANCELLED" | "EXCEPTION";
                /**
                 * @description Để sau. false: hãng chưa chuyển tiền thu hộ
                 * @example true
                 */
                codSettled?: boolean;
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Shipment[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminSettleCod: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CodSettlementRequest;
            };
        };
        responses: {
            /** @description Kết quả từng phần tử */
            207: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "succeeded": 1,
                     *         "failed": 1,
                     *         "results": [
                     *           {
                     *             "key": "SHOP-000123",
                     *             "success": true,
                     *             "code": null,
                     *             "message": null
                     *           },
                     *           {
                     *             "key": "SHOP-000124",
                     *             "success": false,
                     *             "code": "INVALID_TRANSITION",
                     *             "message": "Vận đơn chưa giao xong"
                     *           }
                     *         ]
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: BulkResult;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminMarkInvoiced: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": InvoiceIssued;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: InvoiceInfo;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListPayments: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo trạng thái
                 * @example PENDING
                 */
                status?: "PENDING" | "SUCCEEDED" | "FAILED" | "EXPIRED" | "REVIEW";
                /**
                 * @description Lọc theo kênh thanh toán
                 * @example COD
                 */
                provider?: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
                /**
                 * @description Tìm theo mã đơn hoặc mã giao dịch của cổng, ngân hàng. Có chứa là khớp, không phân biệt hoa thường
                 * @example DH261226000012
                 */
                q?: string;
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminPayment[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminConfirmPayment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lần thanh toán
                 * @example 501
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ManualPaymentConfirm;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 501,
                     *         "orderCode": "DH261225000001",
                     *         "attemptNo": 1,
                     *         "provider": "BANK_TRANSFER",
                     *         "status": "SUCCEEDED",
                     *         "amount": 157000,
                     *         "merchantRef": "DH261225000001P1",
                     *         "providerTxnId": "FT26359000001",
                     *         "responseCode": null,
                     *         "responseMessage": null,
                     *         "bankCode": null,
                     *         "createdAt": "2026-12-25T03:00:00Z",
                     *         "paidAt": "2026-12-25T03:04:10Z"
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminPayment;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminRejectPayment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lần thanh toán
                 * @example 501
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": PaymentRejection;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 501,
                     *         "orderCode": "DH261225000001",
                     *         "attemptNo": 1,
                     *         "provider": "VNPAY",
                     *         "status": "FAILED",
                     *         "amount": 157000,
                     *         "merchantRef": "DH261225000001P1",
                     *         "providerTxnId": "14226112",
                     *         "responseCode": null,
                     *         "responseMessage": "Trang quản lý VNPAY báo giao dịch đã bị đảo",
                     *         "bankCode": null,
                     *         "createdAt": "2026-12-25T03:00:00Z",
                     *         "paidAt": null
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminPayment;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminReconcilePayment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lần thanh toán
                 * @example 501
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminPayment;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            503: components["responses"]["E503"];
        };
    };
    adminListBankTransactions: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo trạng thái
                 * @example UNMATCHED
                 */
                status?: "UNMATCHED" | "MATCHED" | "IGNORED";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: BankTransaction[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminResolveBankTransaction: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã giao dịch ngân hàng
                 * @example 1201
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": BankMatchRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 1201,
                     *         "source": "MANUAL",
                     *         "accountNumber": "0011000000001",
                     *         "amount": 157000,
                     *         "content": "DH261225000001",
                     *         "transactedAt": "2026-12-25T03:04:10Z",
                     *         "status": "MATCHED",
                     *         "orderCode": "DH261225000001"
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: BankTransaction;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminGetShippingRates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ShippingRate[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminSetShippingRates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ShippingRatesRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ShippingRate[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminListRefunds: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo trạng thái
                 * @example PENDING
                 */
                status?: "PENDING" | "PROCESSING" | "SUCCEEDED" | "FAILED";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Refund[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateRefund: {
        parameters: {
            query?: never;
            header: {
                /**
                 * @description UUID do frontend sinh một lần cho mỗi ý định. Gửi lại cùng key thì nhận lại kết quả cũ
                 * @example 5b0c2f8e-7a31-4d5f-9c1e-0a6b3d2f4e18
                 */
                "Idempotency-Key": components["parameters"]["IdempotencyKey"];
            };
            path: {
                /**
                 * @description Mã đơn hàng
                 * @example DH261225000001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CreateRefundRequest;
            };
        };
        responses: {
            /** @description Đã nhận, xử lý ở nền */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Refund;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            422: components["responses"]["E422"];
        };
    };
    adminConfirmRefund: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lệnh hoàn
                 * @example 91
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ManualRefundConfirm;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Refund;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminCancelRefund: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lệnh hoàn
                 * @example 91
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CancelRefundRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Refund;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminReconcileRefund: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã lệnh hoàn
                 * @example 91
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Refund;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            503: components["responses"]["E503"];
        };
    };
    adminListReturns: {
        parameters: {
            query?: {
                /**
                 * @description Mã yêu cầu, mã đơn hoặc số điện thoại người đặt
                 * @example TH261228001
                 */
                q?: string;
                /**
                 * @description Lọc theo trạng thái
                 * @example REQUESTED
                 */
                status?: "REQUESTED" | "APPROVED" | "REJECTED" | "RECEIVED" | "COMPLETED";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Return[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminGetReturn: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã yêu cầu trả
                 * @example TH261228001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Return;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminDecideReturn: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã yêu cầu trả
                 * @example TH261228001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ReturnDecision;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Return;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminReceiveReturn: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã yêu cầu trả
                 * @example TH261228001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ReturnReceipt;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Return;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminCompleteReturn: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã yêu cầu trả
                 * @example TH261228001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Return;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    dashboardTodo: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: DashboardTodo;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    dashboardSummary: {
        parameters: {
            query: {
                /**
                 * @description Ngày đầu, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from: string;
                /**
                 * @description Ngày cuối, tính cả ngày này
                 * @example 2026-12-25
                 */
                to: string;
                /**
                 * @description Đem so với kỳ nào. `PREVIOUS` là kỳ liền trước, `LAST_YEAR` là cùng những ngày của năm trước
                 * @example LAST_YEAR
                 */
                compare?: components["parameters"]["Compare"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "netRevenue": {
                     *           "value": 12500000,
                     *           "previous": 10000000,
                     *           "changePercent": 25
                     *         },
                     *         "deliveredOrders": {
                     *           "value": 80,
                     *           "previous": 64,
                     *           "changePercent": 25
                     *         },
                     *         "averageOrderValue": {
                     *           "value": 156250,
                     *           "previous": 156250,
                     *           "changePercent": 0
                     *         },
                     *         "grossProfit": {
                     *           "value": 3100000,
                     *           "previous": 0,
                     *           "changePercent": null
                     *         },
                     *         "itemsWithoutCost": 0,
                     *         "previousFrom": "2026-11-05T17:00:00Z",
                     *         "previousTo": "2026-11-30T17:00:00Z"
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: DashboardSummary;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    dashboardRevenue: {
        parameters: {
            query: {
                /**
                 * @description Ngày đầu, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from: string;
                /**
                 * @description Ngày cuối, tính cả ngày này
                 * @example 2026-12-25
                 */
                to: string;
                /**
                 * @description Đem so với kỳ nào. `PREVIOUS` là kỳ liền trước, `LAST_YEAR` là cùng những ngày của năm trước
                 * @example LAST_YEAR
                 */
                compare?: components["parameters"]["Compare"];
                /**
                 * @description Mỗi điểm là một ngày, một tuần hay một tháng
                 * @example week
                 */
                interval?: "day" | "week" | "month";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: RevenuePoint[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    dashboardTopProducts: {
        parameters: {
            query: {
                /**
                 * @description Ngày đầu, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from: string;
                /**
                 * @description Ngày cuối, tính cả ngày này
                 * @example 2026-12-25
                 */
                to: string;
                /**
                 * @description Xếp theo doanh thu hoặc số lượng
                 * @example revenue
                 */
                by?: "revenue" | "quantity";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: TopProduct[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    dashboardPayments: {
        parameters: {
            query: {
                /**
                 * @description Ngày đầu, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from: string;
                /**
                 * @description Ngày cuối, tính cả ngày này
                 * @example 2026-12-25
                 */
                to: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: PaymentShare[];
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    revenueReport: {
        parameters: {
            query: {
                /**
                 * @description Ngày đầu, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from: string;
                /**
                 * @description Ngày cuối, tính cả ngày này
                 * @example 2026-12-25
                 */
                to: string;
                /**
                 * @description Mỗi dòng là một ngày, tuần, tháng, quý, năm, sản phẩm, danh mục cấp một, thương hiệu, hay cách thanh toán
                 * @example product
                 */
                groupBy?: "day" | "week" | "month" | "quarter" | "year" | "product" | "category" | "brand" | "payment";
                /**
                 * @description Đem so với kỳ nào. `PREVIOUS` là kỳ liền trước, `LAST_YEAR` là cùng những ngày của năm trước
                 * @example LAST_YEAR
                 */
                compare?: components["parameters"]["Compare"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: RevenueReport;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    dashboardProductTrends: {
        parameters: {
            query: {
                /**
                 * @description Ngày đầu, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from: string;
                /**
                 * @description Ngày cuối, tính cả ngày này
                 * @example 2026-12-25
                 */
                to: string;
                /**
                 * @description Đem so với kỳ nào. `PREVIOUS` là kỳ liền trước, `LAST_YEAR` là cùng những ngày của năm trước
                 * @example LAST_YEAR
                 */
                compare?: components["parameters"]["Compare"];
                /**
                 * @description Nhiều nhất bao nhiêu món mỗi phía
                 * @example 5
                 */
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ProductTrends;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    inventoryReport: {
        parameters: {
            query?: {
                /**
                 * @description Bao nhiêu ngày không bán thì coi là hàng đọng
                 * @example 60
                 */
                days?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: InventoryReport;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    customerReport: {
        parameters: {
            query: {
                /**
                 * @description Ngày đầu, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from: string;
                /**
                 * @description Ngày cuối, tính cả ngày này
                 * @example 2026-12-25
                 */
                to: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CustomerReport;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    orderReport: {
        parameters: {
            query: {
                /**
                 * @description Ngày đầu, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from: string;
                /**
                 * @description Ngày cuối, tính cả ngày này
                 * @example 2026-12-25
                 */
                to: string;
                /**
                 * @description Đem so với kỳ nào. `PREVIOUS` là kỳ liền trước, `LAST_YEAR` là cùng những ngày của năm trước
                 * @example LAST_YEAR
                 */
                compare?: components["parameters"]["Compare"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: OrderReport;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    couponReport: {
        parameters: {
            query: {
                /**
                 * @description Ngày đầu, giờ Việt Nam
                 * @example 2026-12-01
                 */
                from: string;
                /**
                 * @description Ngày cuối, tính cả ngày này
                 * @example 2026-12-25
                 */
                to: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CouponReport;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminListCustomers: {
        parameters: {
            query?: {
                /**
                 * @description Tên, email, số điện thoại
                 * @example 2n2222
                 */
                q?: string;
                /**
                 * @description Mã nhóm khách
                 * @example 1
                 */
                groupId?: number;
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CustomerRow[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminGetCustomer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã khách
                 * @example 7
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CustomerRow;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminUpdateCustomer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã khách
                 * @example 7
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CustomerPatch;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CustomerRow;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminResetCustomerMfa: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã khách
                 * @example 7
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListCustomerGroups: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CustomerGroup[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateCustomerGroup: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CustomerGroupInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CustomerGroup;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminUpdateCustomerGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã nhóm khách
                 * @example 1
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CustomerGroupInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: CustomerGroup;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListCoupons: {
        parameters: {
            query?: {
                /**
                 * @description `true` đang chạy, `false` đã tắt hoặc hết hạn
                 * @example true
                 */
                active?: boolean;
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Coupon[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateCoupon: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CouponInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Coupon;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminUpdateCoupon: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã mã giảm giá
                 * @example 5
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": CouponInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Coupon;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListFlashSales: {
        parameters: {
            query?: {
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: FlashSale[];
                        meta: PageMeta;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateFlashSale: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": FlashSaleInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: FlashSale;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminUpdateFlashSale: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã flash sale
                 * @example 2
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": FlashSaleInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: FlashSale;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminAdjustPoints: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã khách
                 * @example 7
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "points": 100,
                 *       "note": "Bù điểm do lỗi đơn trước"
                 *     }
                 */
                "application/json": PointAdjustment;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 15,
                     *         "type": "ADJUST",
                     *         "points": 100,
                     *         "balanceAfter": 600,
                     *         "orderCode": null,
                     *         "note": "Bù điểm do lỗi đơn trước",
                     *         "createdAt": "2026-12-25T03:00:00Z"
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: PointEntry;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminListTickets: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo trạng thái
                 * @example OPEN
                 */
                status?: "OPEN" | "ANSWERED" | "CLOSED";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminTicketRow[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminGetTicket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã yêu cầu hỗ trợ
                 * @example HT261225001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminTicket;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminUpdateTicket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã yêu cầu hỗ trợ
                 * @example HT261225001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": TicketPatch;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminTicket;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminReplyTicket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã yêu cầu hỗ trợ
                 * @example HT261225001
                 */
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "content": "Shop sẽ gửi bù 10 cái trong hôm nay.",
                 *       "attachmentUrls": []
                 *     }
                 */
                "application/json": MessageInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: TicketMessage;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListReviews: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo trạng thái
                 * @example PENDING
                 */
                status?: "PENDING" | "APPROVED" | "HIDDEN";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminReview[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminModerateReview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã đánh giá
                 * @example 402
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ReviewModeration;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 402,
                     *         "productName": "Transistor 2N2222 NPN",
                     *         "orderCode": "DH261225000001",
                     *         "authorName": "Nguyễn Văn A",
                     *         "rating": 5,
                     *         "content": "Hàng đúng mô tả, giao nhanh.",
                     *         "imageUrls": [
                     *           "https://res.cloudinary.com/demo/image/upload/returns/1.jpg"
                     *         ],
                     *         "status": "APPROVED",
                     *         "shopReply": "Cảm ơn bạn!",
                     *         "createdAt": "2026-12-25T03:00:00Z"
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminReview;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListArticles: {
        parameters: {
            query?: {
                /**
                 * @description Lọc theo trạng thái
                 * @example DRAFT
                 */
                status?: "DRAFT" | "PUBLISHED";
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminArticleRow[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateArticle: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ArticleInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminArticle;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminGetArticle: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã bài viết
                 * @example 31
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminArticle;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminUpdateArticle: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã bài viết
                 * @example 31
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ArticleInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminArticle;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminDeleteArticle: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã bài viết
                 * @example 31
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListArticleCategories: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ArticleCategory[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateArticleCategory: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ArticleCategoryInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: ArticleCategory;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminListBanners: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminBanner[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateBanner: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": BannerInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminBanner;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminListRedirects: {
        parameters: {
            query?: {
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Redirect[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateRedirect: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": RedirectInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Redirect;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminDeleteRedirect: {
        parameters: {
            query: {
                /**
                 * @description Đường dẫn cũ
                 * @example /san-pham/2n2222
                 */
                path: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListQuestions: {
        parameters: {
            query?: {
                /**
                 * @description `true` chỉ lấy câu đang chờ shop trả lời, chờ lâu nhất trước. Không gửi thì lấy hết, mới nhất trước
                 * @example true
                 */
                unanswered?: boolean;
                /**
                 * @description Bắt đầu từ 1
                 * @example 1
                 */
                page?: components["parameters"]["Page"];
                /**
                 * @description Số dòng mỗi trang, tối đa 100
                 * @example 24
                 */
                size?: components["parameters"]["Size"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminQuestion[];
                        meta: PageMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminUpdateQuestion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã câu hỏi hoặc câu trả lời
                 * @example 61
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": QuestionPatch;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminQuestion;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminUpdateBanner: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã banner
                 * @example 6
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": BannerInput;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AdminBanner;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminDeleteBanner: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã banner
                 * @example 6
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListPolicies: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Policy[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminPublishPolicy: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": PolicyInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Policy;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminListStaff: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Staff[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminCreateStaff: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": StaffInput;
            };
        };
        responses: {
            /** @description Đã tạo */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "data": {
                     *         "id": 3,
                     *         "fullName": "Trần Thị B",
                     *         "email": "b@example.com",
                     *         "phone": "0900000000",
                     *         "roleIds": [
                     *           2
                     *         ],
                     *         "roles": [
                     *           "Nhân viên bán hàng"
                     *         ],
                     *         "status": "ACTIVE",
                     *         "lastLoginAt": null,
                     *         "mfaEnabled": false
                     *       },
                     *       "meta": null
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Staff;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            409: components["responses"]["E409"];
        };
    };
    adminUpdateStaff: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã nhân viên
                 * @example 3
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": StaffPatch;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Staff;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
        };
    };
    adminResetStaffMfa: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã nhân viên
                 * @example 3
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: null;
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListRoles: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Role[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminSetRolePermissions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Mã vai trò
                 * @example 2
                 */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": RolePermissionsRequest;
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Role;
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    adminListPermissions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: Permission[];
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminGetSettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        /**
                         * @description Tên cấu hình và giá trị. Số cũng trả ở dạng chuỗi, `null` là để trống
                         * @example {
                         *       "order.payment_timeout_minutes": "15",
                         *       "shipping.free_threshold": "500000"
                         *     }
                         */
                        data: {
                            [key: string]: string | null;
                        };
                        meta: null;
                    };
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminUpdateSettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    [key: string]: string | null;
                };
            };
        };
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        /**
                         * @description Tên cấu hình và giá trị. Số cũng trả ở dạng chuỗi, `null` là để trống
                         * @example {
                         *       "order.payment_timeout_minutes": "15",
                         *       "shipping.free_threshold": "500000"
                         *     }
                         */
                        data: {
                            [key: string]: string | null;
                        };
                        meta: null;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    adminListAuditLogs: {
        parameters: {
            query?: {
                /**
                 * @description Loại đối tượng
                 * @example PRODUCT
                 */
                entityType?: string;
                /**
                 * @description Mã đối tượng
                 * @example 15
                 */
                entityId?: number;
                /**
                 * @description Mã người thực hiện
                 * @example 3
                 */
                actorId?: number;
                /**
                 * @description Lấy từ `meta.nextCursor` của lần trước, lần đầu bỏ trống
                 * @example eyJpZCI6OTg3fQ
                 */
                cursor?: components["parameters"]["Cursor"];
                /**
                 * @description Số dòng mỗi lần tải, tối đa 100
                 * @example 50
                 */
                limit?: components["parameters"]["Limit"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Thành công */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        success: true;
                        data: AuditLog[];
                        meta: CursorMeta;
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
}
type WithRequired<T, K extends keyof T> = T & {
    [P in K]-?: T[P];
};
export type ErrorCode = "VALIDATION_FAILED" | "MFA_CODE_INVALID" | "INVALID_CREDENTIALS" | "UNAUTHENTICATED" | "SESSION_REVOKED" | "AUTH_STEP_EXPIRED" | "FORBIDDEN" | "ACCOUNT_LOCKED" | "MFA_SETUP_REQUIRED" | "OAUTH_NOT_ALLOWED" | "NOT_FOUND" | "OUT_OF_STOCK" | "PRICE_CHANGED" | "COUPON_UNAVAILABLE" | "POLICY_OUTDATED" | "ORDER_NOT_PAYABLE" | "INVALID_TRANSITION" | "VERSION_CONFLICT" | "DUPLICATE" | "IN_USE" | "RETURN_NOT_ALLOWED" | "PASSWORD_REQUIRED" | "LAST_LOGIN_METHOD" | "LAST_ADMIN" | "INSUFFICIENT_POINTS" | "FILE_TOO_LARGE" | "IDEMPOTENCY_MISMATCH" | "REFUND_EXCEEDS_PAID" | "RATE_LIMITED" | "GATEWAY_UNAVAILABLE" | "SERVICE_UNAVAILABLE" | "INTERNAL_ERROR";
export interface FieldError {
    /**
     * @description Tên ô bị lỗi, dạng đường dẫn
     * @example variants[1].sku
     */
    field: string;
    /**
     * @description Nội dung hiện cho người dùng
     * @example SKU đã tồn tại
     */
    message: string;
}
export interface ApiError {
    /** @description Mã lỗi để frontend rẽ nhánh */
    code: ErrorCode;
    /**
     * @description Câu báo lỗi tiếng Việt, hiện thẳng cho người dùng được
     * @example Sản phẩm không đủ hàng
     */
    message: string;
    /**
     * @description Lỗi của từng ô, rỗng nếu không phải lỗi nhập liệu
     * @example []
     */
    fields: FieldError[];
    /**
     * @description Dữ liệu thêm để xử lý tiếp, ví dụ số hàng còn lại
     * @example {
     *       "available": 40
     *     }
     */
    details: {
        [key: string]: unknown;
    } | null;
}
export interface ErrorResponse {
    /**
     * @description Luôn là `false`
     * @constant
     */
    success: false;
    /** @description Thông tin lỗi */
    error: ApiError;
    /**
     * @description Mã để tra log khi báo lỗi cho kỹ thuật
     * @example 9f1c2a
     */
    traceId: string;
}
export interface PageMeta {
    /**
     * Format: int32
     * @description Trang hiện tại, bắt đầu từ 1
     * @example 1
     */
    page: number;
    /**
     * Format: int32
     * @description Số dòng mỗi trang
     * @example 24
     */
    size: number;
    /**
     * Format: int64
     * @description Tổng số dòng
     * @example 137
     */
    totalItems: number;
    /**
     * Format: int32
     * @description Tổng số trang
     * @example 6
     */
    totalPages: number;
}
export interface CursorMeta {
    /**
     * @description Gửi lại ở tham số `cursor` để lấy phần tiếp theo, `null` là đã hết
     * @example eyJpZCI6OTg3fQ
     */
    nextCursor: string | null;
}
export interface CategoryNode {
    /**
     * Format: int64
     * @description Mã danh mục
     * @example 12
     */
    id: number;
    /**
     * @description Tên danh mục
     * @example Transistor
     */
    name: string;
    /**
     * @description Slug danh mục
     * @example transistor
     */
    slug: string;
    /**
     * Format: uri
     * @description Đường dẫn ảnh
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    imageUrl: string | null;
    /**
     * @description Danh mục con
     * @example [
     *       {
     *         "id": 31,
     *         "name": "MOSFET",
     *         "slug": "mosfet",
     *         "imageUrl": null,
     *         "children": []
     *       }
     *     ]
     */
    children: CategoryNode[];
}
export interface Crumb {
    /**
     * @description Tên danh mục
     * @example Transistor
     */
    name: string;
    /**
     * @description Slug danh mục
     * @example transistor
     */
    slug: string;
}
export interface SpecDef {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 4
     */
    id: number;
    /**
     * @description Mã thông số, dùng ở tham số `spec`
     * @example dong_toi_da
     */
    code: string;
    /**
     * @description Tên thông số
     * @example Dòng tối đa
     */
    name: string;
    /**
     * @description Kiểu dữ liệu: `TEXT` chữ, `NUMBER` một số, `RANGE` khoảng số, `BOOLEAN` có/không
     * @example NUMBER
     * @enum {string}
     */
    dataType: "TEXT" | "NUMBER" | "RANGE" | "BOOLEAN";
    /**
     * @description Đơn vị của thông số
     * @example mA
     */
    unit: string | null;
    /**
     * @description Có hiện trong bộ lọc không
     * @example true
     */
    isFilterable: boolean;
    /**
     * @description Bắt buộc nhập khi thêm sản phẩm thuộc danh mục này
     * @example false
     */
    isRequired: boolean;
}
export interface CategoryDetail {
    /**
     * Format: int64
     * @description Mã danh mục
     * @example 12
     */
    id: number;
    /**
     * @description Tên danh mục
     * @example Transistor
     */
    name: string;
    /**
     * @description Slug danh mục
     * @example transistor
     */
    slug: string;
    /**
     * @description Mô tả
     * @example Transistor lưỡng cực, dòng nhỏ
     */
    description: string | null;
    /** @description Đường dẫn từ danh mục gốc tới đây */
    breadcrumbs: Crumb[];
    /**
     * @description Danh mục con
     * @example [
     *       {
     *         "name": "MOSFET",
     *         "slug": "mosfet"
     *       }
     *     ]
     */
    children: Crumb[];
    /** @description Các thông số lọc được trong danh mục */
    filterSpecs: SpecDef[];
}
export interface Brand {
    /**
     * Format: int64
     * @description Mã thương hiệu
     * @example 3
     */
    id: number;
    /**
     * @description Tên thương hiệu
     * @example onsemi
     */
    name: string;
    /**
     * @description Slug thương hiệu
     * @example onsemi
     */
    slug: string;
    /**
     * Format: uri
     * @description Đường dẫn logo
     * @example https://res.cloudinary.com/demo/image/upload/brands/onsemi.png
     */
    logoUrl: string | null;
}
export interface PriceTier {
    /**
     * Format: int32
     * @description Mua từ bao nhiêu cái thì được giá này
     * @example 100
     */
    minQuantity: number;
    /**
     * Format: int64
     * @description Đơn giá áp dụng. Đồng, số nguyên
     * @example 1370
     */
    unitPrice: number;
}
export interface MatchedVariant {
    /**
     * @description Mã hàng của loại đó, gắn vào đường dẫn trang sản phẩm bằng `?sku=`
     * @example RF14-10K
     */
    sku: string;
    /**
     * @description Tên loại
     * @example 10 kΩ / Lẻ từng con
     */
    name: string;
}
export interface ProductCard {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Phần cuối của đường dẫn trang
     * @example transistor-2n2222-npn
     */
    slug: string;
    /**
     * @description Tên
     * @example Transistor 2N2222 NPN
     */
    name: string;
    /**
     * Format: uri
     * @description Đường dẫn ảnh
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    imageUrl: string | null;
    /**
     * @description Tên thương hiệu
     * @example onsemi
     */
    brandName: string | null;
    /**
     * @description Mã hàng của shop, `null` nếu sản phẩm có nhiều biến thể
     * @example TR-2N2222
     */
    sku: string | null;
    /**
     * @description Mã của nhà sản xuất
     * @example 2N2222ATA
     */
    mpn: string | null;
    /**
     * Format: int64
     * @description Mã để thêm thẳng vào giỏ, `null` nếu sản phẩm có nhiều biến thể vì khách phải chọn trước
     * @example 15
     */
    variantId: number | null;
    /**
     * Format: int32
     * @description Số lượng mua tối thiểu, `null` nếu sản phẩm có nhiều biến thể
     * @example 10
     */
    minOrderQty: number | null;
    /**
     * Format: int64
     * @description Giá thấp nhất trong các biến thể. Đồng, số nguyên
     * @example 1500
     */
    priceFrom: number;
    /**
     * Format: int64
     * @description Giá cao nhất trong các biến thể. Đồng, số nguyên
     * @example 1500
     */
    priceTo: number;
    /**
     * Format: int64
     * @description Giá gạch ngang, `null` nếu không giảm giá. Đồng, số nguyên
     * @example 2000
     */
    compareAtPrice: number | null;
    /** @description Mốc giá sỉ đầu tiên của biến thể rẻ nhất, theo giá chung cho mọi khách. `null` nếu không có giá sỉ */
    firstTier: PriceTier | null;
    /**
     * @description Còn hàng không
     * @example true
     */
    inStock: boolean;
    /**
     * Format: int64
     * @description Số lượng bán được ngay, cộng mọi biến thể
     * @example 860
     */
    available: number;
    /**
     * Format: int32
     * @description Số biến thể
     * @example 1
     */
    variantCount: number;
    /**
     * @description Điểm đánh giá trung bình, 0 tới 5
     * @example 4.8
     */
    ratingAvg: number;
    /**
     * Format: int32
     * @description Số lượt đánh giá
     * @example 26
     */
    ratingCount: number;
    /**
     * Format: int64
     * @description Số lượng đã bán
     * @example 1240
     */
    soldCount: number;
    /** @description Thông số kỹ thuật */
    specs: SpecValue[];
    /** @description Chỉ có ở kết quả tìm kiếm, khi từ khoá chỉ riêng tới một loại của sản phẩm nhiều loại (gõ trị số hoặc SKU). Dùng để mở thẳng đúng loại đó. Các danh sách khác luôn là `null` */
    matchedVariant: MatchedVariant | null;
}
export interface SpecValue {
    /**
     * @description Mã thông số
     * @example dong_toi_da
     */
    code: string;
    /**
     * @description Tên thông số
     * @example Dòng tối đa
     */
    name: string;
    /**
     * @description Giá trị đã định dạng để hiển thị
     * @example 600 mA
     */
    text: string;
}
export interface FacetOption {
    /**
     * @description Giá trị để gửi lại ở tham số `spec`, `category` hoặc `brand`
     * @example 600
     */
    value: string;
    /**
     * @description Nhãn hiển thị
     * @example 600 mA
     */
    label: string;
    /**
     * Format: int64
     * @description Số sản phẩm khớp
     * @example 12
     */
    count: number;
}
export interface Facet {
    /**
     * @description Mã thông số, dùng ở tham số `spec`. Riêng `category` là nhóm hàng lớn, gửi ở tham số `category`, mỗi lần một nhóm; `brand` là thương hiệu, gửi ở tham số `brand`
     * @example dong_toi_da
     */
    code: string;
    /**
     * @description Tên thông số
     * @example Dòng tối đa
     */
    name: string;
    /**
     * @description `OPTIONS` hiện danh sách để tick, `RANGE` hiện thanh kéo
     * @example OPTIONS
     * @enum {string}
     */
    type: "OPTIONS" | "RANGE";
    /**
     * @description Đơn vị của thông số
     * @example mA
     */
    unit: string | null;
    /** @description Các lựa chọn */
    options: FacetOption[];
    /**
     * @description Giá trị nhỏ nhất, chỉ có khi `RANGE`
     * @example 100
     */
    min: number | null;
    /**
     * @description Giá trị lớn nhất, chỉ có khi `RANGE`
     * @example 3000
     */
    max: number | null;
}
export interface Image {
    /**
     * Format: uri
     * @description Đường dẫn
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    url: string;
    /**
     * @description Mô tả ảnh cho người dùng trình đọc màn hình
     * @example Transistor 2N2222 vỏ TO-92
     */
    alt: string | null;
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number | null;
}
export interface Document {
    /**
     * @description `DATASHEET`, `SCHEMATIC` sơ đồ mạch, `SOURCE_CODE` mã nguồn, `VIDEO`, `MANUAL` hướng dẫn
     * @example DATASHEET
     * @enum {string}
     */
    type: "DATASHEET" | "SCHEMATIC" | "SOURCE_CODE" | "VIDEO" | "MANUAL";
    /**
     * @description Tiêu đề
     * @example Datasheet 2N2222
     */
    title: string;
    /**
     * Format: uri
     * @description Đường dẫn file
     * @example https://res.cloudinary.com/demo/image/upload/documents/2n2222.pdf
     */
    url: string;
}
export interface Option {
    /**
     * @description Tên tuỳ chọn
     * @example Kiểu chân
     */
    name: string;
    /**
     * @description Các giá trị chọn được
     * @example [
     *       "TO-92"
     *     ]
     */
    values: string[];
}
export interface Variant {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Mã hàng của shop
     * @example TR-2N2222
     */
    sku: string;
    /**
     * @description Mã của nhà sản xuất
     * @example 2N2222ATA
     */
    mpn: string | null;
    /**
     * @description Tên biến thể, `null` nếu chỉ có một
     * @example TO-92
     */
    name: string | null;
    /**
     * @description Giá trị của từng tuỳ chọn, đúng thứ tự `options`
     * @example [
     *       "TO-92"
     *     ]
     */
    optionValues: string[];
    /**
     * Format: int64
     * @description Giá bán lẻ, đã gồm VAT. Đồng, số nguyên
     * @example 1500
     */
    price: number;
    /**
     * Format: int64
     * @description Giá gạch ngang, `null` nếu không giảm giá. Đồng, số nguyên
     * @example 2000
     */
    compareAtPrice: number | null;
    /**
     * @description Bảng giá theo số lượng, tăng dần
     * @example [
     *       {
     *         "minQuantity": 100,
     *         "unitPrice": 1370
     *       },
     *       {
     *         "minQuantity": 500,
     *         "unitPrice": 1290
     *       }
     *     ]
     */
    tiers: PriceTier[];
    /**
     * Format: int32
     * @description Số lượng mua tối thiểu
     * @example 10
     */
    minOrderQty: number;
    /**
     * Format: int32
     * @description Số lượng phải là bội số của số này
     * @example 10
     */
    orderMultiple: number;
    /**
     * @description Kiểu đóng gói
     * @example Túi
     */
    packaging: string | null;
    /**
     * Format: int32
     * @description Số cái trong một gói
     * @example 100
     */
    packageQuantity: number | null;
    /**
     * Format: int32
     * @description Khối lượng, gram
     * @example 1
     */
    weightGram: number;
}
export interface ProductDetail {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Phần cuối của đường dẫn trang
     * @example transistor-2n2222-npn
     */
    slug: string;
    /**
     * @description Tên
     * @example Transistor 2N2222 NPN
     */
    name: string;
    /**
     * @description `ACTIVE` đang bán, `DISCONTINUED` ngừng bán nhưng vẫn xem được
     * @example ACTIVE
     * @enum {string}
     */
    status: "ACTIVE" | "DISCONTINUED";
    /**
     * @description Đơn vị tính
     * @example cái
     */
    unit: string;
    /** @description Thương hiệu, `null` nếu không có */
    brand: Brand | null;
    /** @description Đường dẫn từ danh mục gốc tới đây */
    breadcrumbs: Crumb[];
    /**
     * @description Mô tả ngắn
     * @example Transistor NPN 40V 600mA, vỏ TO-92
     */
    shortDescription: string | null;
    /**
     * @description Mô tả chi tiết, HTML đã lọc mã độc
     * @example <p>Transistor NPN dùng cho mạch khuếch đại và đóng cắt.</p>
     */
    descriptionHtml: string | null;
    /**
     * @description Tiêu đề trên Google do admin tự viết, `null` thì frontend ghép từ tên và mã
     * @example Transistor 2N2222 NPN TO-92 giá sỉ
     */
    metaTitle: string | null;
    /**
     * @description Mô tả trên Google do admin tự viết, `null` thì frontend dùng `shortDescription`
     * @example Transistor 2N2222 vỏ TO-92, 40V 600mA. Có sẵn datasheet, giá sỉ từ 100 con.
     */
    metaDescription: string | null;
    /**
     * @description Xuất xứ, mã nước 2 chữ theo ISO 3166. Frontend tự đổi ra tên nước
     * @example CN
     */
    originCountry: string | null;
    /**
     * @description Đạt chuẩn RoHS, `null` nếu chưa rõ
     * @example true
     */
    isRohs: boolean | null;
    /**
     * @description Vòng đời linh kiện: `ACTIVE` đang sản xuất, `NRND` không nên dùng cho thiết kế mới, `LAST_TIME_BUY` sắp ngừng, `OBSOLETE` đã ngừng
     * @example ACTIVE
     * @enum {string|null}
     */
    lifecycleStatus: "ACTIVE" | "NRND" | "LAST_TIME_BUY" | "OBSOLETE" | null;
    /**
     * Format: int32
     * @description Số tháng bảo hành, 0 là không bảo hành
     * @example 0
     */
    warrantyMonths: number;
    /**
     * @description Thuế suất VAT đang áp dụng, phần trăm
     * @example 8
     */
    taxPercent: number;
    /**
     * @description Giá đã gồm VAT chưa
     * @example true
     */
    priceIncludesTax: boolean;
    /**
     * @description Điểm đánh giá trung bình, 0 tới 5
     * @example 4.8
     */
    ratingAvg: number;
    /**
     * Format: int32
     * @description Số lượt đánh giá
     * @example 26
     */
    ratingCount: number;
    /**
     * Format: int64
     * @description Số lượng đã bán
     * @example 1240
     */
    soldCount: number;
    /** @description Các lựa chọn */
    options: Option[];
    /** @description Các biến thể, luôn có ít nhất một */
    variants: Variant[];
    /** @description Thông số kỹ thuật */
    specs: SpecValue[];
    /** @description Ảnh, ảnh đầu tiên là ảnh đại diện */
    images: Image[];
    /** @description Datasheet, sơ đồ mạch, mã nguồn, video */
    documents: Document[];
    /** @description Các nhãn, bấm vào thì mở `GET /products?tag=slug` */
    tags: Tag[];
    /** @description Các món trong bộ kit, rỗng khi là hàng thường. Bộ có nhiều loại thì lọc theo `bundleVariantId` */
    bundleItems: BundlePart[];
}
export interface SitemapEntry {
    /**
     * @description Phần cuối của đường dẫn trang
     * @example transistor-2n2222-npn
     */
    slug: string;
    /**
     * Format: date-time
     * @description Lần sửa gần nhất
     * @example 2026-12-25T03:00:00Z
     */
    updatedAt: string;
}
export interface VariantOffer {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * Format: int32
     * @description Số lượng bán được ngay
     * @example 860
     */
    available: number;
    /**
     * @description Có mua được lúc này không
     * @example true
     */
    isSellable: boolean;
    /**
     * Format: int64
     * @description Giá bán lẻ, đã gồm VAT. Đồng, số nguyên
     * @example 1500
     */
    price: number;
    /**
     * @description Bảng giá theo số lượng, tăng dần
     * @example [
     *       {
     *         "minQuantity": 100,
     *         "unitPrice": 1370
     *       },
     *       {
     *         "minQuantity": 500,
     *         "unitPrice": 1290
     *       }
     *     ]
     */
    tiers: PriceTier[];
    /** @description Flash sale đang áp dụng, `null` nếu không có */
    flashSale: FlashOffer | null;
}
export interface FlashOffer {
    /**
     * Format: int64
     * @description Giá flash sale. Đồng, số nguyên
     * @example 990
     */
    price: number;
    /**
     * Format: date-time
     * @description Thời điểm kết thúc
     * @example 2026-12-31T17:00:00Z
     */
    endsAt: string;
    /**
     * Format: int32
     * @description Số suất còn lại
     * @example 35
     */
    remaining: number;
    /**
     * Format: int32
     * @description Mỗi đơn được mua tối đa, `null` là không giới hạn
     * @example 10
     */
    maxPerOrder: number | null;
}
export interface Suggestion {
    /** @description Danh sách sản phẩm */
    products: ProductCard[];
    /** @description Danh mục khớp */
    categories: Crumb[];
    /**
     * @description Từ khoá đã sửa lỗi gõ nhầm, để hỏi "Có phải bạn tìm...". Chỉ có khi từ khoá gốc không ra sản phẩm, danh mục nào mà từ khoá đã sửa thì ra
     * @example arduino
     */
    didYouMean: string | null;
}
export interface Province {
    /**
     * Format: int32
     * @description Mã tỉnh/thành
     * @example 1
     */
    id: number;
    /**
     * @description Tên tỉnh/thành
     * @example Hà Nội
     */
    name: string;
}
export interface Ward {
    /**
     * Format: int32
     * @description Mã phường/xã
     * @example 4
     */
    id: number;
    /**
     * @description Tên phường/xã
     * @example Phường Ba Đình
     */
    name: string;
    /**
     * Format: int32
     * @description Mã tỉnh/thành
     * @example 1
     */
    provinceId: number;
}
export interface Policy {
    /**
     * Format: int64
     * @description Mã bản chính sách, dùng ở `acceptedPolicyIds`
     * @example 1
     */
    id: number;
    /**
     * @description Loại chính sách
     * @example TERMS
     * @enum {string}
     */
    type: "TERMS" | "PRIVACY" | "PAYMENT" | "SHIPPING" | "RETURN" | "WARRANTY" | "DISPLAY_RANKING" | "COMPLAINT";
    /**
     * Format: int32
     * @description Số phiên bản
     * @example 2
     */
    version: number;
    /**
     * @description Tiêu đề
     * @example Điều khoản sử dụng
     */
    title: string;
    /**
     * @description Nội dung HTML
     * @example <h2>1. Phạm vi</h2><p>...</p>
     */
    contentHtml: string;
    /**
     * Format: date-time
     * @description Bắt đầu có hiệu lực
     * @example 2026-01-01T00:00:00Z
     */
    effectiveFrom: string;
}
export interface StoreInfo {
    /**
     * @description Tên cửa hàng
     * @example Linh kiện A
     */
    name: string;
    /**
     * @description Số điện thoại hỗ trợ
     * @example 0900000000
     */
    hotline: string;
    /**
     * Format: email
     * @description Email hỗ trợ
     * @example hotro@example.com
     */
    email: string;
    /**
     * @description Địa chỉ
     * @example 1 Đường A, Phường B, Hà Nội
     */
    address: string;
    /**
     * @description Mã số thuế của cửa hàng
     * @example 0100000000
     */
    taxCode: string | null;
    /**
     * Format: int64
     * @description Đơn từ số tiền này được miễn phí ship, `null` là không có. Đồng, số nguyên
     * @example 500000
     */
    freeShippingThreshold: number | null;
    /**
     * @description Các cách thanh toán khách dùng được, tức là đang bật trong cấu hình và đã điền đủ khoá của cổng, tài khoản ngân hàng
     * @example [
     *       "COD",
     *       "VNPAY",
     *       "MOMO",
     *       "BANK_TRANSFER"
     *     ]
     */
    paymentMethods: ("COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH")[];
    /** @description Cách tính điểm tích luỹ */
    loyalty: LoyaltyRules;
}
export interface VerificationRequest {
    /**
     * @description `REGISTER` đăng ký, `RESET_PASSWORD` quên mật khẩu, `CHANGE_CONTACT` đổi email, `DELETE_ACCOUNT` xoá tài khoản, `VERIFY_EMAIL` hoàn tất đăng nhập Google/Facebook
     * @example REGISTER
     * @enum {string}
     */
    purpose: "REGISTER" | "RESET_PASSWORD" | "CHANGE_CONTACT" | "DELETE_ACCOUNT" | "VERIFY_EMAIL";
    /**
     * Format: email
     * @description Email nhận mã
     * @example a@example.com
     */
    email: string;
}
export interface RegisterRequest {
    /**
     * @description Họ tên
     * @example Nguyễn Văn A
     */
    fullName: string;
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone?: string;
    /**
     * Format: password
     * @description Mật khẩu
     * @example MatKhau!2026
     */
    password: string;
    /**
     * @description Mã OTP 6 số nhận qua email
     * @example 482913
     */
    verificationCode: string;
    /**
     * @description Mã các bản chính sách khách đã đồng ý
     * @example [
     *       1,
     *       4
     *     ]
     */
    acceptedPolicyIds: number[];
}
export interface LoginRequest {
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string;
    /**
     * Format: password
     * @description Mật khẩu
     * @example MatKhau!2026
     */
    password: string;
}
export interface LoginResult {
    /**
     * @description `AUTHENTICATED` đã vào, `MFA_REQUIRED` cần mã 2FA, `PROFILE_REQUIRED` cần hoàn tất hồ sơ (chỉ gặp với Google/Facebook)
     * @example AUTHENTICATED
     * @enum {string}
     */
    status: "AUTHENTICATED" | "MFA_REQUIRED" | "PROFILE_REQUIRED";
    /** @description Hồ sơ người dùng, `null` nếu chưa đăng nhập xong */
    user: Me | null;
    /**
     * Format: date-time
     * @description Phiên hết hạn lúc, kể cả khi vẫn đang dùng. `null` nếu chưa đăng nhập xong
     * @example 2027-03-25T03:00:00Z
     */
    sessionExpiresAt: string | null;
}
export interface RefreshResult {
    /**
     * Format: date-time
     * @description Phiên hết hạn lúc, kể cả khi vẫn đang dùng
     * @example 2027-03-25T03:00:00Z
     */
    sessionExpiresAt: string;
}
export interface VerificationSent {
    /**
     * Format: int32
     * @description Bao nhiêu giây nữa được gửi lại
     * @example 60
     */
    resendAfterSeconds: number;
    /**
     * Format: int32
     * @description Mã có hiệu lực bao nhiêu giây
     * @example 600
     */
    expiresInSeconds: number;
}
export interface MfaVerificationRequest {
    /**
     * @description `TOTP` mã 6 số trong ứng dụng, `RECOVERY_CODE` mã dự phòng
     * @example TOTP
     * @enum {string}
     */
    method: "TOTP" | "RECOVERY_CODE";
    /**
     * @description Mã 6 số hoặc mã dự phòng
     * @example 492039
     */
    code: string;
}
export interface OauthProfile {
    /**
     * @description `GOOGLE` hoặc `FACEBOOK`
     * @example GOOGLE
     * @enum {string}
     */
    provider: "GOOGLE" | "FACEBOOK";
    /**
     * Format: email
     * @description Email lấy được, `null` nếu không có
     * @example a@gmail.com
     */
    email: string | null;
    /**
     * @description `true` thì không cần nhập OTP
     * @example true
     */
    emailVerified: boolean;
    /**
     * @description Tên lấy được, `null` nếu không có
     * @example Nguyễn Văn A
     */
    fullName: string | null;
}
export interface OauthProfileRequest {
    /**
     * @description Họ tên
     * @example Nguyễn Văn A
     */
    fullName: string;
    /**
     * Format: email
     * @description Email của tài khoản. Nếu `emailVerified` là `true` thì phải giữ nguyên
     * @example a@gmail.com
     */
    email: string;
    /**
     * @description Mã OTP mục đích `VERIFY_EMAIL`. Bỏ trống nếu `emailVerified` là `true`
     * @example 482913
     */
    verificationCode?: string;
    /**
     * @description Mã các bản chính sách khách đã đồng ý
     * @example [
     *       1,
     *       4
     *     ]
     */
    acceptedPolicyIds: number[];
}
export interface Session {
    /**
     * Format: uuid
     * @description Mã phiên
     * @example 3f2b8c1e-5a7d-4e90-9b1c-2d6f8a0e4c57
     */
    id: string;
    /**
     * @description Tên trình duyệt và hệ điều hành, đọc từ `User-Agent`
     * @example Chrome trên macOS
     */
    device: string;
    /**
     * @description Địa chỉ IP lúc đăng nhập
     * @example 203.0.113.10
     */
    ipAddress: string | null;
    /**
     * @description Đã đăng nhập bằng gì
     * @example PASSWORD
     * @enum {string}
     */
    loginMethod: "PASSWORD" | "GOOGLE" | "FACEBOOK";
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /**
     * Format: date-time
     * @description Hoạt động gần nhất, chính xác tới khoảng 15 phút
     * @example 2026-12-25T03:45:00Z
     */
    lastSeenAt: string;
    /**
     * @description Là thiết bị đang dùng
     * @example true
     */
    current: boolean;
}
export interface SessionsRevoked {
    /**
     * Format: int32
     * @description Số thiết bị đã đăng xuất
     * @example 3
     */
    revoked: number;
}
export interface MfaSetupRequest {
    /**
     * Format: password
     * @description Mật khẩu hiện tại
     * @example MatKhau!2026
     */
    currentPassword: string;
}
export interface MfaSetup {
    /**
     * @description Khoá để nhập tay nếu không quét được mã QR
     * @example JBSWY3DPEHPK3PXP
     */
    secret: string;
    /**
     * @description Nội dung để vẽ mã QR
     * @example otpauth://totp/Shop:a%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Shop
     */
    otpauthUri: string;
    /**
     * Format: date-time
     * @description Phải xác nhận trước lúc này
     * @example 2026-12-25T03:10:00Z
     */
    expiresAt: string;
}
export interface MfaConfirmRequest {
    /**
     * @description Mã 6 số đang hiện trong ứng dụng
     * @example 492039
     */
    code: string;
}
export interface MfaRecoveryCodes {
    /**
     * @description 10 mã dự phòng, chỉ hiện một lần này
     * @example [
     *       "7KQ2-M9XD",
     *       "4HTR-8WPC",
     *       "N3VB-6JFY",
     *       "R8ZL-2CQT",
     *       "5XGD-W7HM",
     *       "B9PK-3VNR",
     *       "T6YC-J4LX",
     *       "M2FW-9QZB",
     *       "H7DR-5KGV",
     *       "C4XN-8TPJ"
     *     ]
     */
    recoveryCodes: string[];
}
export interface MfaDisableRequest {
    /**
     * Format: password
     * @description Mật khẩu hiện tại
     * @example MatKhau!2026
     */
    currentPassword: string;
    /**
     * @description `TOTP` mã 6 số trong ứng dụng, `RECOVERY_CODE` mã dự phòng
     * @example TOTP
     * @enum {string}
     */
    method: "TOTP" | "RECOVERY_CODE";
    /**
     * @description Mã 6 số hoặc mã dự phòng
     * @example 492039
     */
    code: string;
}
export interface PasswordResetRequest {
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string;
    /**
     * @description Mã OTP 6 số nhận qua email
     * @example 482913
     */
    verificationCode: string;
    /**
     * Format: password
     * @description Mật khẩu mới
     * @example MatKhauMoi!2026
     */
    newPassword: string;
}
export interface PasswordChangeRequest {
    /**
     * Format: password
     * @description Mật khẩu hiện tại
     * @example MatKhau!2026
     */
    currentPassword: string;
    /**
     * Format: password
     * @description Mật khẩu mới
     * @example MatKhauMoi!2026
     */
    newPassword: string;
}
export interface Me {
    /**
     * Format: int64
     * @description Mã người dùng
     * @example 7
     */
    id: number;
    /**
     * @description `CUSTOMER` khách, `STAFF` nhân viên
     * @example CUSTOMER
     * @enum {string}
     */
    userType: "CUSTOMER" | "STAFF";
    /**
     * @description Họ tên
     * @example Nguyễn Văn A
     */
    fullName: string;
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string | null;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone: string | null;
    /**
     * Format: uri
     * @description Ảnh đại diện, `null` nếu chưa có
     * @example null
     */
    avatarUrl: string | null;
    /**
     * @description Giới tính: `MALE` nam, `FEMALE` nữ, `OTHER` khác, `null` nếu chưa khai
     * @example null
     * @enum {string|null}
     */
    gender: "MALE" | "FEMALE" | "OTHER" | null;
    /**
     * Format: date
     * @description Ngày sinh
     * @example 2004-05-20
     */
    dateOfBirth: string | null;
    /**
     * @description Tên nhóm khách, `null` là khách lẻ
     * @example null
     */
    customerGroup: string | null;
    /**
     * @description Mã các quyền, khách thì rỗng
     * @example []
     */
    permissions: string[];
    /**
     * Format: int32
     * @description Số thông báo chưa đọc
     * @example 2
     */
    unreadNotifications: number;
    /**
     * @description Đã đặt mật khẩu chưa. Tài khoản tạo bằng Google/Facebook thì chưa có
     * @example true
     */
    hasPassword: boolean;
    /**
     * @description Đã bật 2FA chưa
     * @example false
     */
    mfaEnabled: boolean;
    /**
     * @description Các tài khoản ngoài đã gắn
     * @example [
     *       "GOOGLE"
     *     ]
     */
    oauthProviders: ("GOOGLE" | "FACEBOOK")[];
}
export interface EmailChangeRequest {
    /**
     * Format: email
     * @description Email mới
     * @example moi@example.com
     */
    newEmail: string;
    /**
     * @description Mã OTP 6 số nhận qua email
     * @example 482913
     */
    verificationCode: string;
    /**
     * Format: password
     * @description Mật khẩu hiện tại
     * @example MatKhau!2026
     */
    currentPassword: string;
}
export interface AccountDeletionRequest {
    /**
     * @description Mã OTP 6 số nhận qua email
     * @example 482913
     */
    verificationCode: string;
}
export interface MeUpdate {
    /**
     * @description Họ tên
     * @example Nguyễn Văn A
     */
    fullName?: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone?: string;
    /**
     * @description Giới tính: `MALE` nam, `FEMALE` nữ, `OTHER` khác
     * @example OTHER
     * @enum {string}
     */
    gender?: "MALE" | "FEMALE" | "OTHER";
    /**
     * Format: date
     * @description Ngày sinh
     * @example 2004-05-20
     */
    dateOfBirth?: string;
    /**
     * Format: uri
     * @description Ảnh đại diện
     * @example https://res.cloudinary.com/demo/image/upload/avatars/7.jpg
     */
    avatarUrl?: string;
}
export interface AddressInput {
    /**
     * @description Tên người nhận
     * @example Nguyễn Văn A
     */
    recipientName: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone: string;
    /**
     * Format: int32
     * @description Mã tỉnh/thành
     * @example 1
     */
    provinceId: number;
    /**
     * Format: int32
     * @description Mã phường/xã, phải thuộc `provinceId`
     * @example 4
     */
    wardId: number;
    /**
     * @description Số nhà, tên đường
     * @example 1 Đường A
     */
    street: string;
    /**
     * @description Đặt làm địa chỉ mặc định. Địa chỉ đầu tiên luôn là mặc định; gửi `false` cho địa chỉ đang mặc định thì không đổi
     * @example true
     */
    isDefault?: boolean;
}
export interface Address {
    /**
     * Format: int64
     * @description Mã địa chỉ
     * @example 21
     */
    id: number;
    /**
     * @description Tên người nhận
     * @example Nguyễn Văn A
     */
    recipientName: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone: string;
    /**
     * Format: int32
     * @description Mã tỉnh/thành
     * @example 1
     */
    provinceId: number;
    /**
     * @description Tên tỉnh/thành
     * @example Hà Nội
     */
    provinceName: string;
    /**
     * Format: int32
     * @description Mã phường/xã, phải thuộc `provinceId`
     * @example 4
     */
    wardId: number;
    /**
     * @description Tên phường/xã
     * @example Phường Ba Đình
     */
    wardName: string;
    /**
     * @description Số nhà, tên đường
     * @example 1 Đường A
     */
    street: string;
    /**
     * @description Là mục mặc định
     * @example true
     */
    isDefault: boolean;
}
export interface CompanyInput {
    /**
     * @description Tên công ty
     * @example Công ty TNHH A
     */
    companyName: string;
    /**
     * @description Mã số thuế, 10 hoặc 12 số, chi nhánh thêm gạch ngang và 3 số
     * @example 0100000000
     */
    taxCode: string;
    /**
     * @description Địa chỉ
     * @example 1 Đường A, Phường B, Hà Nội
     */
    address: string;
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone: string | null;
}
export interface Notification {
    /**
     * Format: int64
     * @description Mã thông báo
     * @example 801
     */
    id: number;
    /**
     * @description Loại thông báo, như `ORDER_PAID`, `ORDER_READY`, `ORDER_SHIPPED`, `ORDER_CANCELLED`, `ORDER_KEPT`, `SUPPORT_REPLIED`, `QUESTION_ANSWERED`, `LOW_STOCK` (gửi cho nhân viên). Có thể thêm loại mới, gặp loại lạ thì hiện như bình thường
     * @example ORDER_SHIPPED
     */
    type: string;
    /**
     * @description Tiêu đề
     * @example Đơn hàng đang được giao
     */
    title: string;
    /**
     * @description Nội dung ngắn
     * @example Đơn DH261225000001 đang được giao.
     */
    body: string | null;
    /**
     * @description Bấm vào thì mở trang nào
     * @example /tai-khoan/don-hang/DH261225000001
     */
    linkPath: string | null;
    /**
     * Format: date-time
     * @description Thời điểm đã đọc, `null` là chưa đọc
     * @example null
     */
    readAt: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface NotificationReadRequest {
    /**
     * @description Mã các thông báo cần đánh dấu. Mã không phải của mình thì bỏ qua
     * @example [
     *       801
     *     ]
     */
    ids?: number[];
    /**
     * @description `true` là đánh dấu tất cả, khi đó không cần `ids`
     * @example false
     */
    all?: boolean;
}
export interface PointEntry {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description `EARN` đơn hoàn thành, `REDEEM` dùng cho đơn, `REFUND` trả lại khi huỷ đơn hoặc trả hàng, `ADJUST` nhân viên sửa. `REVOKE`, `EXPIRE` để dành
     * @example EARN
     * @enum {string}
     */
    type: "EARN" | "REDEEM" | "REFUND" | "REVOKE" | "EXPIRE" | "ADJUST";
    /**
     * Format: int32
     * @description Số điểm, âm là trừ
     * @example 137
     */
    points: number;
    /**
     * Format: int32
     * @description Số dư sau thay đổi này
     * @example 500
     */
    balanceAfter: number;
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode: string | null;
    /**
     * @description Ghi chú, `null` nếu không có
     * @example null
     */
    note: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface PointAccount {
    /**
     * Format: int32
     * @description Số điểm đang có
     * @example 500
     */
    balance: number;
    /**
     * Format: int32
     * @description Tổng điểm từng tích được từ các đơn hoàn thành
     * @example 1200
     */
    lifetimeEarned: number;
    /** @description Lịch sử cộng trừ điểm, mới nhất trước */
    entries: PointEntry[];
}
export interface LoyaltyRules {
    /**
     * Format: int64
     * @description Mỗi chừng này tiền hàng được 1 điểm, `null` là không tích điểm nữa. Đồng, số nguyên
     * @example 10000
     */
    earnAmount: number | null;
    /**
     * Format: int64
     * @description Một điểm giảm được bao nhiêu. Đồng, số nguyên
     * @example 100
     */
    pointValue: number;
    /**
     * Format: int32
     * @description Điểm trả được tối đa bao nhiêu phần trăm tiền hàng của một đơn, sau khi trừ mã giảm giá. `0` là không cho dùng điểm
     * @example 50
     */
    maxPercent: number;
}
export interface QuotePoints {
    /**
     * Format: int32
     * @description Số điểm đang có
     * @example 500
     */
    balance: number;
    /**
     * Format: int32
     * @description Dùng được tối đa bao nhiêu điểm cho đơn này
     * @example 300
     */
    usable: number;
    /**
     * Format: int32
     * @description Số điểm sẽ dùng, là `pointsToUse` nhưng không quá `usable`. Tiền giảm nằm ở `totals.pointsDiscount`
     * @example 0
     */
    used: number;
    /**
     * Format: int32
     * @description Số điểm được cộng khi đơn hoàn thành, nếu không trả lại món nào
     * @example 13
     */
    toEarn: number;
}
export interface CartItemInput {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * Format: int32
     * @description Số lượng
     * @example 100
     */
    quantity: number;
}
export interface CartItemPatch {
    /**
     * Format: int32
     * @description Số lượng mới
     * @example 100
     */
    quantity?: number;
    /**
     * @description Có chọn để thanh toán không
     * @example true
     */
    isSelected?: boolean;
}
export interface LineIssue {
    /**
     * @description `OUT_OF_STOCK` hết hàng, `LOW_STOCK` không đủ, `DISCONTINUED` ngừng bán, `BELOW_MIN_QTY` dưới mức tối thiểu, `NOT_MULTIPLE` không đúng bội số, `PRICE_CHANGED` giá vừa đổi
     * @example LOW_STOCK
     * @enum {string}
     */
    code: "OUT_OF_STOCK" | "LOW_STOCK" | "DISCONTINUED" | "BELOW_MIN_QTY" | "NOT_MULTIPLE" | "PRICE_CHANGED";
    /**
     * @description Nội dung hiện cho khách
     * @example Chỉ còn 40 cái
     */
    message: string;
    /**
     * Format: int32
     * @description Số lượng nên đổi thành
     * @example 40
     */
    suggestedQuantity: number | null;
}
export interface CartLine {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * @description Slug sản phẩm, để tạo link
     * @example transistor-2n2222-npn
     */
    productSlug: string;
    /**
     * @description Tên
     * @example Transistor 2N2222 NPN
     */
    name: string;
    /**
     * @description Tên biến thể, `null` nếu chỉ có một biến thể
     * @example TO-92
     */
    variantName: string | null;
    /**
     * @description Mã hàng của shop
     * @example TR-2N2222
     */
    sku: string;
    /**
     * Format: uri
     * @description Đường dẫn ảnh
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    imageUrl: string | null;
    /**
     * @description Đơn vị tính
     * @example cái
     */
    unit: string;
    /**
     * Format: int32
     * @description Số lượng
     * @example 100
     */
    quantity: number;
    /**
     * @description Có chọn để thanh toán không
     * @example true
     */
    isSelected: boolean;
    /**
     * Format: int64
     * @description Giá trước khi áp giá sỉ, flash sale. Đồng, số nguyên
     * @example 1500
     */
    listPrice: number;
    /**
     * Format: int64
     * @description Đơn giá áp dụng. Đồng, số nguyên
     * @example 1370
     */
    unitPrice: number;
    /**
     * Format: int64
     * @description Thành tiền của dòng. Đồng, số nguyên
     * @example 137000
     */
    lineTotal: number;
    /**
     * Format: int32
     * @description Số lượng bán được ngay. Trong giỏ là cộng mọi kho, trong bảng tính tiền là ở kho sẽ xuất hàng
     * @example 860
     */
    available: number;
    /**
     * Format: int32
     * @description Số lượng mua tối thiểu
     * @example 10
     */
    minOrderQty: number;
    /**
     * Format: int32
     * @description Số lượng phải là bội số của số này
     * @example 10
     */
    orderMultiple: number;
    /**
     * @description Mức giá sỉ kế tiếp để mời khách mua thêm, `null` nếu đã ở mức cao nhất
     * @example {
     *       "minQuantity": 500,
     *       "unitPrice": 1290
     *     }
     */
    nextTier: PriceTier | null;
    /**
     * @description Vấn đề của dòng này, rỗng là bình thường
     * @example []
     */
    issues: LineIssue[];
}
export interface Cart {
    /** @description Các dòng hàng */
    items: CartLine[];
    /**
     * Format: int32
     * @description Số dòng đang chọn
     * @example 1
     */
    selectedCount: number;
    /**
     * Format: int64
     * @description Tiền hàng trước giảm giá. Đồng, số nguyên
     * @example 137000
     */
    subtotal: number;
    /**
     * Format: int64
     * @description Mua thêm bao nhiêu để được miễn phí ship, `null` nếu không áp dụng. Đồng, số nguyên
     * @example 363000
     */
    amountToFreeShipping: number | null;
}
export interface ShippingAddress {
    /**
     * @description Tên người nhận
     * @example Nguyễn Văn A
     */
    recipientName: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone: string;
    /**
     * Format: int32
     * @description Mã tỉnh/thành
     * @example 1
     */
    provinceId: number;
    /**
     * Format: int32
     * @description Mã phường/xã, phải thuộc `provinceId`
     * @example 11
     */
    wardId: number;
    /**
     * @description Số nhà, tên đường
     * @example 1 Đường A
     */
    street: string;
}
export interface QuoteRequest {
    /** @description Các dòng hàng, mỗi biến thể một dòng */
    items: CartItemInput[];
    /**
     * @description `DELIVERY` giao tận nơi, `PICKUP` nhận tại cửa hàng
     * @example DELIVERY
     * @enum {string}
     */
    fulfillmentType: "DELIVERY" | "PICKUP";
    /**
     * Format: int32
     * @description Mã tỉnh/thành, bắt buộc khi `DELIVERY`
     * @example 1
     */
    provinceId?: number;
    /**
     * Format: int32
     * @description Mã phường/xã, phải thuộc `provinceId`. Bắt buộc khi `DELIVERY`
     * @example 11
     */
    wardId?: number;
    /**
     * Format: int64
     * @description Cửa hàng khách đến lấy, bắt buộc khi `PICKUP`. Lấy từ `GET /pickup-locations`
     * @example 1
     */
    warehouseId?: number;
    /**
     * @description Mã giảm giá
     * @example CHAO10K
     */
    couponCode?: string;
    /**
     * Format: int32
     * @description Số điểm muốn dùng, phải đăng nhập. Nhiều hơn số dùng được thì tự giảm xuống
     * @example 0
     */
    pointsToUse?: number;
    /**
     * @description Số điện thoại người nhận, gửi ngay khi khách đã gõ, để mã giới hạn lượt mỗi khách và mã đơn đầu tiên được xét ngay lúc tính thử. Không gửi, hoặc chưa phải một số điện thoại, thì chưa xét theo số; lúc đặt hàng vẫn xét
     * @example 0912000333
     */
    customerPhone?: string;
}
export interface PaymentOption {
    /**
     * @description Cách thanh toán: `COD` trả khi nhận, `VNPAY`, `MOMO`, `BANK_TRANSFER` chuyển khoản, `CASH` tiền mặt tại cửa hàng
     * @example VNPAY
     * @enum {string}
     */
    method: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
    /**
     * @description Có dùng được cho đơn này không
     * @example true
     */
    available: boolean;
    /**
     * @description Vì sao không dùng được, `null` nếu dùng được
     * @example null
     */
    reason: string | null;
}
export interface CouponResult {
    /**
     * @description Mã khách đã nhập
     * @example CHAO10K
     */
    code: string;
    /**
     * @description Mã có được áp dụng không
     * @example true
     */
    applied: boolean;
    /**
     * Format: int64
     * @description Số tiền được giảm. Đồng, số nguyên
     * @example 10000
     */
    discount: number;
    /**
     * @description Vì sao không áp dụng được, `null` nếu áp dụng được
     * @example null
     */
    reason: string | null;
}
export interface Totals {
    /**
     * Format: int64
     * @description Tiền hàng trước giảm giá. Đồng, số nguyên
     * @example 137000
     */
    subtotal: number;
    /**
     * Format: int64
     * @description Giảm từ mã giảm giá. Đồng, số nguyên
     * @example 10000
     */
    couponDiscount: number;
    /**
     * Format: int64
     * @description Giảm từ điểm. Đồng, số nguyên
     * @example 0
     */
    pointsDiscount: number;
    /**
     * Format: int64
     * @description Phí giao hàng. Đồng, số nguyên
     * @example 30000
     */
    shippingFee: number;
    /**
     * Format: int64
     * @description Giảm phí giao hàng. Đồng, số nguyên
     * @example 0
     */
    shippingDiscount: number;
    /**
     * Format: int64
     * @description Số tiền khách phải trả. Đồng, số nguyên
     * @example 157000
     */
    grandTotal: number;
    /**
     * Format: int64
     * @description Phần VAT đã nằm trong tiền hàng. Đồng, số nguyên
     * @example 9407
     */
    taxIncluded: number;
}
export interface Quote {
    /** @description Các dòng */
    lines: CartLine[];
    /** @description Bảng tính tiền */
    totals: Totals;
    /** @description Kết quả áp mã, `null` nếu không nhập mã */
    coupon: CouponResult | null;
    /**
     * Format: date
     * @description Dự kiến giao sớm nhất
     * @example 2026-12-27
     */
    estimatedDeliveryFrom: string | null;
    /**
     * Format: date
     * @description Dự kiến giao muộn nhất
     * @example 2026-12-30
     */
    estimatedDeliveryTo: string | null;
    /** @description Các cách thanh toán và có dùng được không */
    paymentOptions: PaymentOption[];
    /**
     * @description Các bản chính sách khách phải đồng ý trước khi đặt
     * @example [
     *       1,
     *       4
     *     ]
     */
    requiredPolicyIds: number[];
    /** @description Điểm tích luỹ, `null` khi chưa đăng nhập */
    points: QuotePoints | null;
}
export interface PickupLocation {
    /**
     * Format: int64
     * @description Mã kho, dùng ở `warehouseId`
     * @example 1
     */
    id: number;
    /**
     * @description Tên cửa hàng
     * @example Cửa hàng Hà Nội
     */
    name: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone: string | null;
    /**
     * @description Địa chỉ
     * @example 1 Đường A, Phường B, Hà Nội
     */
    address: string;
}
export interface InvoiceInput {
    /**
     * @description Tên công ty
     * @example Công ty TNHH A
     */
    companyName: string;
    /**
     * @description Mã số thuế, 10 hoặc 12 số, chi nhánh thêm gạch ngang và 3 số
     * @example 0100000000
     */
    taxCode: string;
    /**
     * @description Địa chỉ
     * @example 1 Đường A, Phường B, Hà Nội
     */
    address: string;
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string;
}
export interface CreateOrderRequest {
    /** @description Các dòng hàng, mỗi biến thể một dòng */
    items: CartItemInput[];
    /**
     * @description `DELIVERY` giao tận nơi, `PICKUP` nhận tại cửa hàng
     * @example DELIVERY
     * @enum {string}
     */
    fulfillmentType: "DELIVERY" | "PICKUP";
    /** @description Địa chỉ giao, bắt buộc khi `DELIVERY` */
    shippingAddress?: ShippingAddress;
    /**
     * Format: int64
     * @description Cửa hàng khách đến lấy, bắt buộc khi `PICKUP`. Lấy từ `GET /pickup-locations`
     * @example 1
     */
    warehouseId?: number;
    /**
     * @description Tên khách
     * @example Nguyễn Văn A
     */
    customerName: string;
    /**
     * @description Số điện thoại khách
     * @example 0900000000
     */
    customerPhone: string;
    /**
     * Format: email
     * @description Email khách
     * @example a@example.com
     */
    customerEmail: string;
    /**
     * @description Cách thanh toán: `COD` trả khi nhận, `VNPAY`, `MOMO`, `BANK_TRANSFER` chuyển khoản, `CASH` tiền mặt tại cửa hàng
     * @example VNPAY
     * @enum {string}
     */
    paymentMethod: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
    /**
     * @description Mã giảm giá
     * @example CHAO10K
     */
    couponCode?: string;
    /**
     * Format: int32
     * @description Số điểm muốn dùng, phải đăng nhập. Nhiều hơn số dùng được thì tự giảm xuống
     * @example 0
     */
    pointsToUse?: number;
    /**
     * Format: int64
     * @description Số tiền khách đang nhìn thấy, chỉ để đối chiếu. Đồng, số nguyên
     * @example 157000
     */
    expectedGrandTotal: number;
    /**
     * @description Mã các bản chính sách khách đã đồng ý
     * @example [
     *       1,
     *       4
     *     ]
     */
    acceptedPolicyIds: number[];
    /** @description Thông tin xuất hoá đơn công ty. Bỏ trống là không cần hoá đơn */
    invoice?: InvoiceInput;
    /**
     * @description Lời nhắn của khách
     * @example Gọi trước khi giao
     */
    customerNote?: string;
}
export interface PaymentAction {
    /**
     * @description `REDIRECT` chuyển sang `url`, `BANK_TRANSFER` hiện mã QR và số tài khoản, `NONE` không cần làm gì. Cổng thanh toán không trả lời lúc đặt hàng thì cũng là `NONE`: đơn đã có, khách trả lại ở trang kết quả
     * @example REDIRECT
     * @enum {string}
     */
    type: "REDIRECT" | "BANK_TRANSFER" | "NONE";
    /**
     * Format: uri
     * @description Trang thanh toán, chỉ có khi `REDIRECT`
     * @example https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_Amount=15700000
     */
    url: string | null;
    /**
     * @description Nội dung để vẽ mã QR, chỉ có khi `BANK_TRANSFER`
     * @example null
     */
    qrContent: string | null;
    /** @description Tài khoản nhận tiền, chỉ có khi `BANK_TRANSFER` */
    bankAccount: BankAccount | null;
    /**
     * Format: date-time
     * @description Hết hạn lúc
     * @example 2026-12-25T03:15:00Z
     */
    expiresAt: string | null;
}
export interface BankAccount {
    /**
     * @description Tên ngân hàng
     * @example Vietcombank
     */
    bankName: string;
    /**
     * @description Số tài khoản
     * @example 0011000000001
     */
    accountNumber: string;
    /**
     * @description Tên chủ tài khoản
     * @example CONG TY LINH KIEN A
     */
    accountName: string;
    /**
     * Format: int64
     * @description Số tiền. Đồng, số nguyên
     * @example 157000
     */
    amount: number;
    /**
     * @description Nội dung chuyển khoản, khách phải ghi đúng. Là mã đơn kèm số thứ tự của lần trả
     * @example DH261225000001P1
     */
    transferContent: string;
}
export interface OrderCreated {
    /**
     * @description Mã đơn
     * @example DH261225000001
     */
    code: string;
    /**
     * @description Trạng thái đơn ngay sau khi đặt
     * @example PENDING_PAYMENT
     * @enum {string}
     */
    status: "PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
    /**
     * Format: int64
     * @description Số tiền khách phải trả. Đồng, số nguyên
     * @example 157000
     */
    grandTotal: number;
    /**
     * @description Mã xem đơn của khách vãng lai, `null` nếu đã đăng nhập
     * @example k3JxQ0v9b2
     */
    accessToken: string | null;
    /** @description Việc cần làm tiếp để thanh toán */
    payment: PaymentAction;
}
export interface OrderItem {
    /**
     * Format: int64
     * @description Mã dòng hàng, dùng khi trả hàng và đánh giá
     * @example 301
     */
    id: number;
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * @description Slug sản phẩm, `null` nếu đã xoá
     * @example transistor-2n2222-npn
     */
    productSlug: string | null;
    /**
     * @description Mã hàng lúc mua
     * @example TR-2N2222
     */
    sku: string;
    /**
     * @description Tên sản phẩm lúc mua
     * @example Transistor 2N2222 NPN
     */
    productName: string;
    /**
     * @description Tên biến thể, `null` nếu chỉ có một biến thể
     * @example TO-92
     */
    variantName: string | null;
    /**
     * Format: uri
     * @description Đường dẫn ảnh
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    imageUrl: string | null;
    /**
     * @description Đơn vị tính
     * @example cái
     */
    unit: string;
    /**
     * Format: int64
     * @description Giá trước khi áp giá sỉ, flash sale. Đồng, số nguyên
     * @example 1500
     */
    listPrice: number;
    /**
     * Format: int64
     * @description Đơn giá áp dụng. Đồng, số nguyên
     * @example 1370
     */
    unitPrice: number;
    /**
     * Format: int32
     * @description Số lượng
     * @example 100
     */
    quantity: number;
    /**
     * Format: int64
     * @description Thành tiền của dòng. Đồng, số nguyên
     * @example 137000
     */
    lineTotal: number;
    /**
     * Format: int64
     * @description Phần giảm giá của đơn chia cho dòng này. Đồng, số nguyên
     * @example 10000
     */
    allocatedDiscount: number;
    /**
     * @description Thuế suất VAT lúc mua, phần trăm
     * @example 8
     */
    vatPercent: number;
    /**
     * Format: date
     * @description Bảo hành tới ngày, `null` nếu không có
     * @example null
     */
    warrantyUntil: string | null;
    /**
     * Format: int32
     * @description Còn được trả bao nhiêu cái
     * @example 100
     */
    returnableQuantity: number;
    /**
     * @description Được đánh giá không
     * @example false
     */
    canReview: boolean;
}
export interface TimelineEntry {
    /**
     * @description Mã trạng thái
     * @example PENDING
     */
    status: string;
    /**
     * @description Tên trạng thái để hiển thị
     * @example Chờ xác nhận
     */
    label: string;
    /**
     * @description Ghi chú, `null` nếu không có
     * @example null
     */
    note: string | null;
    /**
     * Format: date-time
     * @description Thời điểm
     * @example 2026-12-25T03:04:10Z
     */
    at: string;
}
export interface ShipmentInfo {
    /**
     * @description Tên bên giao hàng
     * @example Shop tự giao
     */
    carrier: string;
    /**
     * @description Mã vận đơn
     * @example SHOP-000123
     */
    trackingCode: string | null;
    /**
     * @description Mã trạng thái giao hàng
     * @example IN_TRANSIT
     * @enum {string}
     */
    status: "CREATED" | "PICKED" | "IN_TRANSIT" | "DELIVERING" | "DELIVERED" | "FAILED" | "RETURNING" | "RETURNED" | "CANCELLED" | "EXCEPTION";
    /**
     * Format: date-time
     * @description Dự kiến giao tới
     * @example 2026-12-28T10:00:00Z
     */
    expectedDeliveryAt: string | null;
    /** @description Hành trình giao hàng */
    events: TimelineEntry[];
}
export interface PaymentInfo {
    /**
     * @description Kênh thanh toán
     * @example VNPAY
     * @enum {string}
     */
    provider: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
    /**
     * @description `PENDING` đang chờ, `SUCCEEDED` thành công, `FAILED` thất bại, `EXPIRED` quá hạn, `REVIEW` cần nhân viên kiểm tra
     * @example SUCCEEDED
     * @enum {string}
     */
    status: "PENDING" | "SUCCEEDED" | "FAILED" | "EXPIRED" | "REVIEW";
    /**
     * Format: int64
     * @description Số tiền. Đồng, số nguyên
     * @example 157000
     */
    amount: number;
    /**
     * @description Lý do lỗi để hiện cho khách, `null` nếu không lỗi
     * @example null
     */
    message: string | null;
    /**
     * Format: date-time
     * @description Thời điểm đã trả tiền
     * @example 2026-12-25T03:04:10Z
     */
    paidAt: string | null;
}
export interface Order {
    /**
     * @description Mã đơn
     * @example DH261225000001
     */
    code: string;
    /**
     * @description Trạng thái đơn
     * @example PENDING
     * @enum {string}
     */
    status: "PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
    /**
     * @description Tình trạng tiền: `UNPAID` chưa trả, `PAID` đã trả, `PARTIALLY_REFUNDED` hoàn một phần, `REFUNDED` hoàn hết
     * @example PAID
     * @enum {string}
     */
    paymentStatus: "UNPAID" | "PAID" | "PARTIALLY_REFUNDED" | "REFUNDED";
    /**
     * @description Cách thanh toán: `COD` trả khi nhận, `VNPAY`, `MOMO`, `BANK_TRANSFER` chuyển khoản, `CASH` tiền mặt tại cửa hàng
     * @example VNPAY
     * @enum {string}
     */
    paymentMethod: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
    /**
     * Format: date-time
     * @description Thời điểm đặt
     * @example 2026-12-25T03:00:00Z
     */
    placedAt: string;
    /**
     * Format: date-time
     * @description Hạn thanh toán, `null` nếu đã trả hoặc không cần trả trước
     * @example null
     */
    paymentDueAt: string | null;
    /**
     * @description `DELIVERY` giao tận nơi, `PICKUP` nhận tại cửa hàng
     * @example DELIVERY
     * @enum {string}
     */
    fulfillmentType: "DELIVERY" | "PICKUP";
    /** @description Cửa hàng khách tới lấy, `null` nếu giao tận nơi hoặc cửa hàng chưa ghi địa chỉ */
    pickupLocation: PickupLocation | null;
    /** @description Nơi khách gửi hàng trả về, chỉ có khi đơn ở bước Đã giao. `null` nếu cửa hàng chưa ghi địa chỉ */
    returnLocation: PickupLocation | null;
    /**
     * @description Tên khách
     * @example Nguyễn Văn A
     */
    customerName: string;
    /**
     * @description Số điện thoại khách
     * @example 0900000000
     */
    customerPhone: string;
    /**
     * Format: email
     * @description Email khách
     * @example a@example.com
     */
    customerEmail: string | null;
    /**
     * @description Địa chỉ giao đã ghép thành một dòng, `null` nếu nhận tại cửa hàng
     * @example 1 Đường A, Phường B, Hà Nội
     */
    shipAddressText: string | null;
    /** @description Các dòng hàng */
    items: OrderItem[];
    /** @description Bảng tính tiền */
    totals: Totals;
    /**
     * Format: int64
     * @description Đã trả. Đồng, số nguyên
     * @example 157000
     */
    paidAmount: number;
    /**
     * Format: int64
     * @description Đã hoàn. Đồng, số nguyên
     * @example 0
     */
    refundedAmount: number;
    /**
     * Format: int64
     * @description Giá trị hàng khách đã trả lại, không còn phải thu. Số phải thu của đơn là `totals.grandTotal - returnedAmount`, đơn đã huỷ thì là 0. Đồng, số nguyên
     * @example 0
     */
    returnedAmount: number;
    /** @description Các lần thanh toán */
    payments: PaymentInfo[];
    /**
     * @description Thông tin giao hàng, `null` nếu chưa giao
     * @example null
     */
    shipment: ShipmentInfo | null;
    /** @description Lịch sử trạng thái, mới nhất trước */
    timeline: TimelineEntry[];
    /**
     * Format: date
     * @description Dự kiến giao sớm nhất
     * @example 2026-12-27
     */
    estimatedDeliveryFrom: string | null;
    /**
     * Format: date
     * @description Dự kiến giao muộn nhất
     * @example 2026-12-30
     */
    estimatedDeliveryTo: string | null;
    /**
     * @description Lời nhắn của khách
     * @example Gọi trước khi giao
     */
    customerNote: string | null;
    /**
     * @description Các nút được hiện: `PAY` thanh toán, `CANCEL` huỷ ngay, `REQUEST_CANCEL` xin huỷ, `RETURN` trả hàng, `WARRANTY` bảo hành (để sau), `REVIEW` đánh giá, `REORDER` mua lại
     * @example [
     *       "REQUEST_CANCEL"
     *     ]
     */
    allowedActions: ("PAY" | "CANCEL" | "REQUEST_CANCEL" | "RETURN" | "WARRANTY" | "REVIEW" | "REORDER")[];
    /** @description Hoá đơn công ty khách yêu cầu, `null` nếu không có */
    invoice: InvoiceInfo | null;
    /**
     * Format: int32
     * @description Số điểm khách đã dùng cho đơn này. Tiền giảm nằm ở `totals.pointsDiscount`
     * @example 0
     */
    pointsUsed: number;
}
export interface OrderSummary {
    /**
     * @description Mã đơn
     * @example DH261225000001
     */
    code: string;
    /**
     * @description Trạng thái đơn
     * @example PENDING
     * @enum {string}
     */
    status: "PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
    /**
     * @description Tình trạng tiền: `UNPAID` chưa trả, `PAID` đã trả, `PARTIALLY_REFUNDED` hoàn một phần, `REFUNDED` hoàn hết
     * @example PAID
     * @enum {string}
     */
    paymentStatus: "UNPAID" | "PAID" | "PARTIALLY_REFUNDED" | "REFUNDED";
    /**
     * Format: int64
     * @description Số tiền khách phải trả. Đồng, số nguyên
     * @example 157000
     */
    grandTotal: number;
    /**
     * Format: int32
     * @description Số dòng hàng
     * @example 1
     */
    itemCount: number;
    /**
     * @description Tên món đầu tiên
     * @example Transistor 2N2222 NPN
     */
    firstItemName: string;
    /**
     * Format: uri
     * @description Ảnh món đầu tiên
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    firstItemImageUrl: string | null;
    /**
     * Format: date-time
     * @description Thời điểm đặt
     * @example 2026-12-25T03:00:00Z
     */
    placedAt: string;
}
export interface OrderLookupRequest {
    /**
     * @description Mã đơn
     * @example DH261225000001
     */
    code: string;
    /**
     * @description Số điện thoại đã dùng khi đặt
     * @example 0900000000
     */
    phone: string;
}
export interface OrderLookupResult {
    /**
     * @description Mã đơn
     * @example DH261225000001
     */
    code: string;
    /**
     * @description Trạng thái đơn
     * @example SHIPPING
     * @enum {string}
     */
    status: "PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
    /**
     * @description Tình trạng tiền: `UNPAID` chưa trả, `PAID` đã trả, `PARTIALLY_REFUNDED` hoàn một phần, `REFUNDED` hoàn hết
     * @example PAID
     * @enum {string}
     */
    paymentStatus: "UNPAID" | "PAID" | "PARTIALLY_REFUNDED" | "REFUNDED";
    /**
     * Format: date-time
     * @description Thời điểm đặt
     * @example 2026-12-25T03:00:00Z
     */
    placedAt: string;
    /** @description Lịch sử trạng thái, mới nhất trước */
    timeline: TimelineEntry[];
    /**
     * @description Mã vận đơn
     * @example SHOP-000123
     */
    trackingCode: string | null;
}
export interface CreatePaymentRequest {
    /**
     * @description Kênh muốn dùng
     * @example MOMO
     * @enum {string}
     */
    provider: "VNPAY" | "MOMO" | "BANK_TRANSFER";
}
export interface PaymentStatusResult {
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode: string;
    /**
     * @description Trạng thái đơn
     * @example PENDING
     * @enum {string}
     */
    orderStatus: "PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
    /**
     * @description Tình trạng tiền: `UNPAID` chưa trả, `PAID` đã trả, `PARTIALLY_REFUNDED` hoàn một phần, `REFUNDED` hoàn hết
     * @example PAID
     * @enum {string}
     */
    paymentStatus: "UNPAID" | "PAID" | "PARTIALLY_REFUNDED" | "REFUNDED";
    /** @description Lần thanh toán gần nhất, `null` nếu chưa có */
    latest: PaymentInfo | null;
    /**
     * @description Có được thanh toán lại không. Cổng nói đã trừ tiền nhưng còn nghi vấn (`REVIEW`) thì là `false`, phải chờ shop xem
     * @example false
     */
    canRetry: boolean;
}
export interface InvoiceInfo {
    /**
     * @description Tên công ty
     * @example Công ty TNHH A
     */
    companyName: string;
    /**
     * @description Mã số thuế
     * @example 0100000000
     */
    taxCode: string;
    /**
     * @description Địa chỉ
     * @example 1 Đường A, Phường B, Hà Nội
     */
    address: string;
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string;
    /**
     * @description Số hoá đơn
     * @example 00000123
     */
    invoiceNo: string | null;
    /**
     * Format: date-time
     * @description Thời điểm xuất
     * @example 2026-12-26T02:00:00Z
     */
    issuedAt: string | null;
}
export interface InvoiceIssued {
    /**
     * @description Số hoá đơn
     * @example 00000123
     */
    invoiceNo: string;
    /**
     * Format: date-time
     * @description Thời điểm xuất
     * @example 2026-12-26T02:00:00Z
     */
    issuedAt: string;
}
export interface CancelRequest {
    /**
     * @description Lý do huỷ
     * @example Đặt nhầm số lượng
     */
    reason: string;
}
export interface CancelResult {
    /**
     * @description Trạng thái đơn sau yêu cầu này
     * @example CANCELLED
     * @enum {string}
     */
    status: "PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
    /**
     * @description `true` là đang chờ shop đồng ý, `false` là đã huỷ ngay
     * @example false
     */
    pendingApproval: boolean;
    /**
     * Format: int64
     * @description Số tiền sẽ hoàn. Đồng, số nguyên
     * @example 157000
     */
    refundExpected: number;
}
export interface ReturnItemInput {
    /**
     * Format: int64
     * @description Mã dòng hàng trong đơn
     * @example 301
     */
    orderItemId: number;
    /**
     * Format: int32
     * @description Số lượng muốn trả
     * @example 10
     */
    quantity: number;
}
export interface CreateReturnRequest {
    /**
     * @description Hiện chỉ nhận RETURN. WARRANTY để sau, trả 400
     * @example RETURN
     * @enum {string}
     */
    type: "RETURN" | "WARRANTY";
    /**
     * @description `DEFECTIVE` lỗi, `WRONG_ITEM` giao sai, `NOT_AS_DESCRIBED` không đúng mô tả, `CHANGED_MIND` đổi ý, `OTHER` khác
     * @example DEFECTIVE
     * @enum {string}
     */
    reason: "DEFECTIVE" | "WRONG_ITEM" | "NOT_AS_DESCRIBED" | "CHANGED_MIND" | "OTHER";
    /**
     * @description Mô tả tình trạng hàng
     * @example 10 cái không dẫn điện
     */
    description?: string;
    /**
     * @description Ảnh kèm theo, lấy từ API tải ảnh, tối đa 5 ảnh
     * @example [
     *       "https://res.cloudinary.com/demo/image/upload/returns/1.jpg"
     *     ]
     */
    imageUrls?: string[];
    /** @description Các món muốn trả, mỗi món một dòng */
    items: ReturnItemInput[];
}
export interface ReturnItem {
    /**
     * Format: int64
     * @description Mã dòng hàng trong đơn
     * @example 301
     */
    orderItemId: number;
    /**
     * @description Mã hàng lúc mua
     * @example TRA-2N2222
     */
    sku: string;
    /**
     * @description Tên sản phẩm lúc mua
     * @example Transistor 2N2222 NPN
     */
    productName: string;
    /**
     * @description Tên biến thể, `null` nếu không có
     * @example null
     */
    variantName: string | null;
    /**
     * @description Ảnh lúc mua, `null` nếu không có
     * @example null
     */
    imageUrl: string | null;
    /**
     * Format: int32
     * @description Số lượng khách xin trả
     * @example 10
     */
    quantity: number;
    /**
     * Format: int32
     * @description Số còn tốt, nhập lại kho
     * @example 8
     */
    receivedQuantity: number;
    /**
     * Format: int32
     * @description Số bị hỏng, vẫn hoàn tiền nhưng không nhập lại kho. Tốt cộng hỏng không vượt số khách xin trả
     * @example 2
     */
    damagedQuantity: number;
}
export interface Return {
    /**
     * @description Mã yêu cầu trả
     * @example TH261228001
     */
    code: string;
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode: string;
    /**
     * @description Tên người đặt
     * @example Trần Bình
     */
    customerName: string;
    /**
     * @description Số điện thoại người đặt
     * @example 0901234567
     */
    customerPhone: string;
    /**
     * @description `RETURN` trả hàng, `WARRANTY` bảo hành (để sau)
     * @example RETURN
     * @enum {string}
     */
    type: "RETURN" | "WARRANTY";
    /**
     * @description `REQUESTED` chờ duyệt, `APPROVED` đã duyệt, `REJECTED` từ chối, `RECEIVED` kho đã nhận, `COMPLETED` xong
     * @example RECEIVED
     * @enum {string}
     */
    status: "REQUESTED" | "APPROVED" | "REJECTED" | "RECEIVED" | "COMPLETED";
    /**
     * @description Hướng xử lý: `REFUND` hoàn tiền, `REPLACE` đổi mới và `REPAIR` sửa để sau
     * @example REFUND
     * @enum {string|null}
     */
    resolution: "REFUND" | "REPLACE" | "REPAIR" | null;
    /**
     * @description Mã lý do khách chọn
     * @example DEFECTIVE
     * @enum {string}
     */
    reason: "DEFECTIVE" | "WRONG_ITEM" | "NOT_AS_DESCRIBED" | "CHANGED_MIND" | "OTHER";
    /**
     * @description Mô tả của khách, `null` nếu không có
     * @example 10 cái không dẫn điện
     */
    description: string | null;
    /**
     * @description Ảnh kèm theo, lấy từ API tải ảnh
     * @example [
     *       "https://res.cloudinary.com/demo/image/upload/returns/1.jpg"
     *     ]
     */
    imageUrls: string[];
    /** @description Các dòng hàng */
    items: ReturnItem[];
    /**
     * Format: int64
     * @description Số tiền phải hoàn, tính khi kho nhận hàng, trước đó là 0. Đồng, số nguyên
     * @example 13700
     */
    refundAmount: number;
    /**
     * @description Mã đơn đổi hàng, để sau
     * @example null
     */
    replacementOrderCode: string | null;
    /**
     * @description Ghi chú của nhân viên
     * @example Đủ điều kiện trả
     */
    staffNote: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface CreateTicketRequest {
    /**
     * @description `QUESTION` hỏi, `COMPLAINT` khiếu nại, `PRIVACY` yêu cầu về dữ liệu cá nhân
     * @example COMPLAINT
     * @enum {string}
     */
    type: "QUESTION" | "COMPLAINT" | "PRIVACY";
    /**
     * @description Mã đơn hàng cần hỏi. Phải là đơn của tài khoản này, hoặc đúng email hay số điện thoại lúc đặt
     * @example DH261225000001
     */
    orderCode?: string;
    /**
     * @description Tên người gửi
     * @example Nguyễn Văn A
     */
    name: string;
    /**
     * Format: email
     * @description Email nhận trả lời
     * @example a@example.com
     */
    email: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone?: string;
    /**
     * @description Tiêu đề
     * @example Giao thiếu hàng
     */
    subject: string;
    /**
     * @description Nội dung
     * @example Đơn của tôi thiếu 10 cái.
     */
    content: string;
    /**
     * @description Ảnh đính kèm, tải lên bằng `POST /uploads/signatures` với `purpose` là `SUPPORT_IMAGE`
     * @example [
     *       "https://res.cloudinary.com/demo/image/upload/support/1.jpg"
     *     ]
     */
    attachmentUrls?: string[];
}
export interface TicketMessage {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Là câu trả lời của shop
     * @example false
     */
    isStaff: boolean;
    /**
     * @description Người gửi. Câu trả lời của shop thì khách thấy tên cửa hàng, nhân viên thấy tên người trả lời
     * @example Nguyễn Văn A
     */
    senderName: string;
    /**
     * @description Nội dung
     * @example Đơn của tôi thiếu 10 cái.
     */
    content: string;
    /**
     * @description Ảnh, file đính kèm
     * @example [
     *       "https://res.cloudinary.com/demo/image/upload/returns/1.jpg"
     *     ]
     */
    attachmentUrls: string[];
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface Ticket {
    /**
     * @description Mã yêu cầu
     * @example HT261225001
     */
    code: string;
    /**
     * @description Loại yêu cầu
     * @example COMPLAINT
     * @enum {string}
     */
    type: "QUESTION" | "COMPLAINT" | "PRIVACY";
    /**
     * @description Tiêu đề
     * @example Giao thiếu hàng
     */
    subject: string;
    /**
     * @description `OPEN` chờ trả lời, `ANSWERED` đã trả lời, `CLOSED` đã đóng
     * @example OPEN
     * @enum {string}
     */
    status: "OPEN" | "ANSWERED" | "CLOSED";
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode: string | null;
    /**
     * @description Tên người liên hệ
     * @example Nguyễn Văn A
     */
    contactName: string;
    /**
     * Format: email
     * @description Email nhận trả lời, `null` khi khách đã xoá tài khoản
     * @example a@example.com
     */
    contactEmail: string | null;
    /** @description Các tin nhắn, cũ nhất trước */
    messages: TicketMessage[];
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /**
     * Format: date-time
     * @description Sửa lần cuối lúc
     * @example 2026-12-25T04:00:00Z
     */
    updatedAt: string;
}
export interface TicketSummary {
    /**
     * @description Mã yêu cầu
     * @example HT261225001
     */
    code: string;
    /**
     * @description Loại yêu cầu
     * @example COMPLAINT
     * @enum {string}
     */
    type: "QUESTION" | "COMPLAINT" | "PRIVACY";
    /**
     * @description Tiêu đề
     * @example Giao thiếu hàng
     */
    subject: string;
    /**
     * @description `OPEN` chờ trả lời, `ANSWERED` đã trả lời, `CLOSED` đã đóng
     * @example OPEN
     * @enum {string}
     */
    status: "OPEN" | "ANSWERED" | "CLOSED";
    /**
     * @description Tên người liên hệ
     * @example Nguyễn Văn A
     */
    contactName: string;
    /**
     * Format: date-time
     * @description Sửa lần cuối lúc
     * @example 2026-12-25T04:00:00Z
     */
    updatedAt: string;
}
export interface MessageInput {
    /**
     * @description Nội dung
     * @example Đơn của tôi thiếu 10 cái.
     */
    content: string;
    /**
     * @description Ảnh đính kèm, tải lên bằng `POST /uploads/signatures` với `purpose` là `SUPPORT_IMAGE`
     * @example [
     *       "https://res.cloudinary.com/demo/image/upload/support/1.jpg"
     *     ]
     */
    attachmentUrls?: string[];
}
export interface Review {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 402
     */
    id: number;
    /**
     * @description Tên người viết
     * @example Nguyễn Văn A
     */
    authorName: string;
    /**
     * Format: int32
     * @description Số sao, 1 tới 5
     * @example 5
     */
    rating: number;
    /**
     * @description Nhận xét, `null` nếu chỉ chấm sao
     * @example Hàng đúng mô tả, giao nhanh.
     */
    content: string | null;
    /**
     * @description Ảnh kèm theo, lấy từ API tải ảnh
     * @example [
     *       "https://res.cloudinary.com/demo/image/upload/returns/1.jpg"
     *     ]
     */
    imageUrls: string[];
    /**
     * @description Tên biến thể, `null` nếu chỉ có một biến thể
     * @example TO-92
     */
    variantName: string | null;
    /**
     * @description Trả lời của shop, `null` nếu chưa có
     * @example Cảm ơn bạn!
     */
    shopReply: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface CreateReviewRequest {
    /**
     * Format: int64
     * @description Mã dòng hàng trong đơn
     * @example 301
     */
    orderItemId: number;
    /**
     * Format: int32
     * @description Số sao, 1 tới 5
     * @example 5
     */
    rating: number;
    /**
     * @description Nhận xét
     * @example Hàng đúng mô tả, giao nhanh.
     */
    content?: string;
    /**
     * @description Ảnh kèm theo, lấy từ API tải ảnh
     * @example [
     *       "https://res.cloudinary.com/demo/image/upload/returns/1.jpg"
     *     ]
     */
    imageUrls?: string[];
}
export interface Question {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 61
     */
    id: number;
    /**
     * @description Tên gọi của khách, không có họ và tên đệm. Nhân viên viết thì là tên cửa hàng
     * @example Anh
     */
    authorName: string;
    /**
     * @description Câu hỏi
     * @example Con này thay được BC547 không?
     */
    content: string;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /** @description Các câu trả lời, cũ nhất trước */
    answers: Answer[];
}
export interface Answer {
    /**
     * @description Tên gọi của khách, không có họ và tên đệm. Nhân viên viết thì là tên cửa hàng
     * @example Bốn Vạch
     */
    authorName: string;
    /**
     * @description Là câu trả lời của shop
     * @example true
     */
    isStaff: boolean;
    /**
     * @description Câu trả lời
     * @example Được, nhưng thứ tự chân khác nhau.
     */
    content: string;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface QuestionInput {
    /**
     * @description Câu hỏi hoặc câu trả lời
     * @example Con này thay được BC547 không?
     */
    content: string;
    /**
     * Format: int64
     * @description Mã câu hỏi muốn trả lời, bỏ trống là câu hỏi mới
     * @example 61
     */
    parentId?: number;
}
export interface AdminQuestion {
    /**
     * Format: int64
     * @description Mã câu hỏi
     * @example 61
     */
    id: number;
    /**
     * Format: int64
     * @description Mã sản phẩm
     * @example 15
     */
    productId: number;
    /**
     * @description Slug sản phẩm, dùng để trả lời qua `POST /products/{slug}/questions`
     * @example transistor-2n2222-npn
     */
    productSlug: string;
    /**
     * @description Tên sản phẩm
     * @example Transistor 2N2222 NPN
     */
    productName: string;
    /**
     * @description Họ tên đầy đủ của người hỏi
     * @example Nguyễn Văn Anh
     */
    authorName: string;
    /**
     * @description Người hỏi là nhân viên
     * @example false
     */
    isStaff: boolean;
    /**
     * @description Câu hỏi
     * @example Con này thay được BC547 không?
     */
    content: string;
    /**
     * @description Đang ẩn thì khách không thấy cả câu hỏi lẫn các câu trả lời
     * @example false
     */
    isHidden: boolean;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /** @description Các câu trả lời, cũ nhất trước, kể cả câu đang ẩn */
    answers: AdminAnswer[];
}
export interface AdminAnswer {
    /**
     * Format: int64
     * @description Mã câu trả lời
     * @example 62
     */
    id: number;
    /**
     * @description Họ tên đầy đủ của người trả lời, kể cả nhân viên
     * @example Trần Bình
     */
    authorName: string;
    /**
     * @description Là câu trả lời của shop
     * @example true
     */
    isStaff: boolean;
    /**
     * @description Câu trả lời
     * @example Được, nhưng thứ tự chân khác nhau.
     */
    content: string;
    /**
     * @description Đang ẩn
     * @example false
     */
    isHidden: boolean;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:10:00Z
     */
    createdAt: string;
}
export interface QuestionPatch {
    /**
     * @description `true` ẩn với khách, `false` hiện lại
     * @example true
     */
    isHidden: boolean;
}
export interface ArticleSummary {
    /**
     * @description Slug bài viết
     * @example cach-chon-transistor
     */
    slug: string;
    /**
     * @description Tiêu đề bài
     * @example Cách chọn transistor
     */
    title: string;
    /**
     * @description Tóm tắt
     * @example Hướng dẫn chọn transistor cho người mới
     */
    summary: string | null;
    /**
     * Format: uri
     * @description Ảnh thu nhỏ
     * @example https://res.cloudinary.com/demo/image/upload/articles/1.jpg
     */
    thumbnailUrl: string | null;
    /**
     * Format: date-time
     * @description Thời điểm đăng
     * @example 2026-12-20T02:00:00Z
     */
    publishedAt: string;
}
export interface Article {
    /**
     * @description Slug bài viết
     * @example cach-chon-transistor
     */
    slug: string;
    /**
     * @description Tiêu đề bài
     * @example Cách chọn transistor
     */
    title: string;
    /**
     * @description Nội dung HTML đã lọc mã độc
     * @example <p>Nội dung.</p>
     */
    contentHtml: string;
    /**
     * Format: date-time
     * @description Thời điểm đăng
     * @example 2026-12-20T02:00:00Z
     */
    publishedAt: string;
    /** @description Danh sách sản phẩm */
    products: ProductCard[];
}
export interface Banner {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 6
     */
    id: number;
    /**
     * @description Tiêu đề, dùng làm mô tả ảnh
     * @example Giảm giá cuối năm
     */
    title: string;
    /**
     * Format: uri
     * @description Đường dẫn ảnh
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    imageUrl: string;
    /**
     * @description Bấm vào thì mở trang nào
     * @example /danh-muc/transistor
     */
    linkUrl: string | null;
}
export interface StockAlertRequest {
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string;
}
export interface FlashSale {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 2
     */
    id: number;
    /**
     * @description Tên đợt
     * @example Flash sale cuối năm
     */
    name: string;
    /**
     * Format: date-time
     * @description Thời điểm bắt đầu
     * @example 2026-12-25T17:00:00Z
     */
    startsAt: string;
    /**
     * Format: date-time
     * @description Thời điểm kết thúc
     * @example 2026-12-31T17:00:00Z
     */
    endsAt: string;
    /** @description Các dòng hàng */
    items: FlashSaleItem[];
}
export interface FlashSaleItem {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /** @description Sản phẩm */
    product: ProductCard;
    /**
     * Format: int64
     * @description Giá bán trong flash sale. Đồng, số nguyên
     * @example 990
     */
    salePrice: number;
    /**
     * Format: int32
     * @description Tổng số suất
     * @example 50
     */
    quantityLimit: number;
    /**
     * Format: int32
     * @description Đã bán trong đợt này
     * @example 15
     */
    soldQuantity: number;
}
export interface BomLine {
    /**
     * Format: int32
     * @description Số thứ tự dòng trong file
     * @example 3
     */
    lineNo: number;
    /**
     * @description Mã khách ghi trong file
     * @example 2N2222A
     */
    rawCode: string | null;
    /**
     * @description Mô tả khách ghi trong file
     * @example Transistor NPN TO-92
     */
    rawText: string | null;
    /**
     * @description Vị trí trên mạch
     * @example Q1, Q2
     */
    designators: string | null;
    /**
     * Format: int32
     * @description Số lượng cần, như trong file
     * @example 10
     */
    quantity: number;
    /**
     * @description Kết quả ghép: `EXACT` đúng mã, `PARTIAL` gần đúng nên khách phải xem lại, `NONE` không thấy, `MANUAL` khách tự chọn
     * @example EXACT
     * @enum {string}
     */
    matchStatus: "EXACT" | "PARTIAL" | "NONE" | "MANUAL";
    /** @description Hàng đã ghép, `null` nếu chưa có. `quantity` trong này đã nâng lên cho đủ mức mua tối thiểu và bội số */
    match: CartLine | null;
    /** @description Tối đa 5 sản phẩm khác để chọn thay, chỉ có ở dòng `PARTIAL` và `NONE` */
    candidates: ProductCard[];
}
export interface Bom {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 9
     */
    id: number;
    /**
     * @description Tên danh sách
     * @example Mạch nguồn 5V
     */
    name: string;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /** @description Các dòng */
    lines: BomLine[];
    /**
     * Format: int32
     * @description Số dòng đã ghép được
     * @example 18
     */
    matchedCount: number;
    /**
     * Format: int64
     * @description Tạm tính tiền các dòng đã ghép mà còn bán, chưa có phí ship. Đồng, số nguyên
     * @example 850000
     */
    estimatedTotal: number;
}
export interface BomSummary {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 9
     */
    id: number;
    /**
     * @description Tên danh sách
     * @example Mạch nguồn 5V
     */
    name: string;
    /**
     * Format: int32
     * @description Tổng số dòng
     * @example 20
     */
    lineCount: number;
    /**
     * Format: int32
     * @description Số dòng đã ghép được
     * @example 18
     */
    matchedCount: number;
    /**
     * Format: date-time
     * @description Sửa lần cuối lúc
     * @example 2026-12-25T04:00:00Z
     */
    updatedAt: string;
}
export interface BomLinePatch {
    /**
     * Format: int64
     * @description Mã biến thể muốn dùng, dòng thành `MANUAL`. `0` là bỏ món đang ghép, dòng thành `NONE`. Không gửi thì giữ nguyên
     * @example 15
     */
    variantId?: number;
    /**
     * Format: int32
     * @description Số lượng cần. Không gửi thì giữ nguyên
     * @example 100
     */
    quantity?: number;
}
export interface VnpayIpnReply {
    /**
     * @description Mã trả lời VNPay: `00` đã ghi nhận, `01` không thấy đơn, `02` đã xử lý rồi, `04` sai số tiền, `97` sai chữ ký, `99` lỗi khác
     * @example 00
     * @enum {string}
     */
    RspCode: "00" | "01" | "02" | "04" | "97" | "99";
    /**
     * @description Diễn giải
     * @example Confirm Success
     */
    Message: string;
}
export interface SepayReply {
    /**
     * @description Thành công hay không
     * @example true
     */
    success: boolean;
}
export interface SepayWebhook {
    /**
     * Format: int64
     * @description Mã giao dịch phía SePay, dùng để chống trùng
     * @example 92704
     */
    id: number;
    /**
     * @description Tên ngân hàng SePay báo
     * @example Vietcombank
     */
    gateway: string;
    /**
     * @description Thời điểm giao dịch, giờ Việt Nam
     * @example 2026-12-25 10:04:10
     */
    transactionDate: string;
    /**
     * @description Số tài khoản
     * @example 0011000000001
     */
    accountNumber: string;
    /**
     * @description Mã đơn SePay tách được từ nội dung, `null` nếu không thấy
     * @example DH261225000001
     */
    code?: string | null;
    /**
     * @description Nội dung chuyển khoản
     * @example DH261225000001
     */
    content: string;
    /**
     * @description `in` tiền vào, `out` tiền ra
     * @example in
     * @enum {string}
     */
    transferType: "in" | "out";
    /**
     * Format: int64
     * @description Số tiền giao dịch. Đồng, số nguyên
     * @example 157000
     */
    transferAmount: number;
    /**
     * @description Mã tham chiếu của ngân hàng
     * @example FT26359000001
     */
    referenceCode?: string;
}
export interface MomoIpn {
    /**
     * @description Mã đối tác MoMo cấp
     * @example MOMOXXXX
     */
    partnerCode: string;
    /**
     * @description Mã giao dịch của mình gửi MoMo
     * @example DH261225000001P1
     */
    orderId: string;
    /**
     * @description Mã yêu cầu của mình gửi MoMo
     * @example DH261225000001P1
     */
    requestId: string;
    /**
     * Format: int64
     * @description Số tiền. Đồng, số nguyên
     * @example 157000
     */
    amount: number;
    /**
     * @description Mô tả giao dịch
     * @example Thanh toan DH261225000001
     */
    orderInfo?: string;
    /**
     * @description Loại ví
     * @example momo_wallet
     */
    orderType?: string;
    /**
     * Format: int64
     * @description Mã giao dịch phía MoMo
     * @example 4088878653
     */
    transId: number;
    /**
     * Format: int32
     * @description `0` là thành công
     * @example 0
     */
    resultCode: number;
    /**
     * @description Diễn giải kết quả
     * @example Successful.
     */
    message?: string;
    /**
     * @description Khách trả bằng gì
     * @example qr
     */
    payType?: string;
    /**
     * Format: int64
     * @description Thời điểm trả lời, mili giây
     * @example 1798168000000
     */
    responseTime: number;
    /**
     * @description Dữ liệu thêm, mình để trống
     * @example
     */
    extraData?: string;
    /**
     * @description Chữ ký HMAC-SHA256
     * @example 9f1c2a7b
     */
    signature: string;
}
export interface OpeningStock {
    /**
     * Format: int64
     * @description Mã kho, phải đang dùng
     * @example 1
     */
    warehouseId: number;
    /**
     * Format: int32
     * @description Số lượng
     * @example 100
     */
    quantity: number;
    /**
     * Format: int64
     * @description Giá vốn một cái. Đồng, số nguyên
     * @example 800
     */
    unitCost: number;
}
export interface AdminPriceTier {
    /**
     * Format: int64
     * @description Mã nhóm khách, bỏ trống là mọi khách
     * @example 1
     */
    customerGroupId: number | null;
    /**
     * Format: int32
     * @description Mua từ bao nhiêu cái thì được giá này
     * @example 100
     */
    minQuantity: number;
    /**
     * Format: int64
     * @description Đơn giá áp dụng. Đồng, số nguyên
     * @example 1370
     */
    unitPrice: number;
}
export interface AdminVariantInput {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id?: number;
    /**
     * @description Mã hàng của shop, không trùng, không phân biệt hoa thường
     * @example TR-2N2222
     */
    sku: string;
    /**
     * @description Mã của nhà sản xuất
     * @example 2N2222ATA
     */
    mpn?: string | null;
    /**
     * @description Mã vạch
     * @example 8930000000015
     */
    barcode?: string | null;
    /**
     * @description Giá trị của từng tuỳ chọn, đúng thứ tự `options`
     * @example [
     *       "TO-92"
     *     ]
     */
    optionValues?: string[];
    /**
     * Format: int64
     * @description Giá bán lẻ, đã gồm VAT. Đồng, số nguyên
     * @example 1500
     */
    price: number;
    /**
     * Format: int64
     * @description Giá gạch ngang, `null` nếu không giảm giá. Đồng, số nguyên
     * @example 2000
     */
    compareAtPrice?: number | null;
    /**
     * Format: int32
     * @description Số lượng mua tối thiểu
     * @example 10
     */
    minOrderQty?: number | null;
    /**
     * Format: int32
     * @description Số lượng phải là bội số của số này
     * @example 10
     */
    orderMultiple?: number | null;
    /**
     * @description Kiểu đóng gói
     * @example Túi
     */
    packaging?: string | null;
    /**
     * Format: int32
     * @description Số cái trong một gói
     * @example 100
     */
    packageQuantity?: number | null;
    /**
     * Format: int32
     * @description Khối lượng, gram. Phải lớn hơn 0 khi đăng bán
     * @example 1
     */
    weightGram?: number;
    /**
     * Format: int32
     * @description Dài, cm
     * @example 10
     */
    lengthCm?: number | null;
    /**
     * Format: int32
     * @description Rộng, cm
     * @example 8
     */
    widthCm?: number | null;
    /**
     * Format: int32
     * @description Cao, cm
     * @example 2
     */
    heightCm?: number | null;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive?: boolean;
    /** @description Bảng giá sỉ */
    priceTiers?: AdminPriceTier[];
    /** @description Tồn đầu kỳ, chỉ nhận khi tạo mới */
    openingStock?: OpeningStock;
}
export interface SpecInput {
    /**
     * Format: int64
     * @description Mã thông số
     * @example 4
     */
    specId: number;
    /**
     * @description Giá trị hiển thị
     * @example 600 mA
     */
    displayText: string;
    /**
     * @description Giá trị số để lọc. Khoảng số thì là cận dưới
     * @example 600
     */
    numMin: number | null;
    /**
     * @description Cận trên của khoảng số
     * @example 600
     */
    numMax: number | null;
}
export interface ImageInput {
    /**
     * Format: uri
     * @description Địa chỉ https, hoặc đường dẫn trong web bắt đầu bằng `/`
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    url: string;
    /**
     * @description Mô tả ảnh cho người dùng trình đọc màn hình
     * @example Transistor 2N2222 vỏ TO-92
     */
    alt: string | null;
    /**
     * @description SKU của biến thể mà ảnh này thuộc về, bỏ trống là ảnh chung
     * @example TR-2N2222
     */
    variantSku: string | null;
    /**
     * Format: int32
     * @description Thứ tự hiển thị, nhỏ đứng trước
     * @example 1
     */
    sortOrder: number;
}
export interface AdminProductInput {
    /**
     * @description Mã sản phẩm, không trùng
     * @example 2N2222
     */
    code: string;
    /**
     * @description Tên
     * @example Transistor 2N2222 NPN
     */
    name: string;
    /**
     * @description Slug, bỏ trống thì tự sinh từ tên. Khi sửa mà bỏ trống thì giữ slug cũ
     * @example transistor-2n2222-npn
     */
    slug?: string | null;
    /**
     * Format: int64
     * @description Mã danh mục
     * @example 12
     */
    categoryId?: number;
    /**
     * Format: int64
     * @description Mã thương hiệu
     * @example 3
     */
    brandId?: number | null;
    /**
     * Format: int64
     * @description Mã nhóm thuế
     * @example 1
     */
    taxClassId?: number;
    /**
     * @description Đơn vị tính
     * @example cái
     */
    unit?: string;
    /**
     * @description Mô tả ngắn
     * @example Transistor NPN 40V 600mA, vỏ TO-92
     */
    shortDescription?: string | null;
    /**
     * @description Mô tả chi tiết, HTML đã lọc mã độc
     * @example <p>Transistor NPN dùng cho mạch khuếch đại và đóng cắt.</p>
     */
    descriptionHtml?: string | null;
    /**
     * @description Từ khoá phụ để tìm
     * @example 2n2222a npn to92
     */
    searchKeywords?: string | null;
    /**
     * Format: int32
     * @description Số tháng bảo hành, 0 là không bảo hành
     * @example 0
     */
    warrantyMonths?: number | null;
    /**
     * @description Xuất xứ, mã nước 2 chữ theo ISO 3166
     * @example CN
     */
    originCountry?: string | null;
    /**
     * @description Đạt chuẩn RoHS, `null` nếu chưa rõ
     * @example true
     */
    isRohs?: boolean | null;
    /**
     * @description Vòng đời linh kiện: `ACTIVE` đang sản xuất, `NRND` không nên dùng cho thiết kế mới, `LAST_TIME_BUY` sắp ngừng, `OBSOLETE` đã ngừng
     * @example ACTIVE
     * @enum {string|null}
     */
    lifecycleStatus?: "ACTIVE" | "NRND" | "LAST_TIME_BUY" | "OBSOLETE" | null;
    /**
     * @description `DRAFT` nháp, `ACTIVE` đang bán, `DISCONTINUED` ngừng bán
     * @example ACTIVE
     * @enum {string}
     */
    status: "DRAFT" | "ACTIVE" | "DISCONTINUED";
    /**
     * @description Hiện ở trang chủ
     * @example false
     */
    isFeatured?: boolean;
    /**
     * @description Tiêu đề cho Google
     * @example Transistor 2N2222 NPN TO-92
     */
    metaTitle?: string | null;
    /**
     * @description Mô tả cho Google
     * @example Mua transistor 2N2222, có giá sỉ từ 100 cái.
     */
    metaDescription?: string | null;
    /** @description Các lựa chọn */
    options?: Option[];
    /** @description Các biến thể, luôn có ít nhất một */
    variants?: AdminVariantInput[];
    /** @description Thông số kỹ thuật */
    specs?: SpecInput[];
    /** @description Ảnh, ảnh đầu tiên là ảnh đại diện */
    images?: ImageInput[];
    /** @description Datasheet, sơ đồ mạch, mã nguồn, video */
    documents?: Document[];
    /**
     * Format: int32
     * @description Bắt buộc khi sửa: gửi lại số đã nhận lúc mở form
     * @example 3
     */
    version?: number;
}
export interface AdminVariant {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Mã hàng của shop
     * @example TR-2N2222
     */
    sku: string;
    /**
     * @description Mã của nhà sản xuất
     * @example 2N2222ATA
     */
    mpn: string | null;
    /**
     * @description Mã vạch
     * @example 8930000000015
     */
    barcode: string | null;
    /**
     * @description Tên biến thể, `null` nếu chỉ có một
     * @example TO-92
     */
    name: string | null;
    /**
     * @description Giá trị của từng tuỳ chọn, đúng thứ tự `options`
     * @example [
     *       "TO-92"
     *     ]
     */
    optionValues: string[];
    /**
     * Format: int64
     * @description Giá bán lẻ, đã gồm VAT. Đồng, số nguyên
     * @example 1500
     */
    price: number;
    /**
     * Format: int64
     * @description Giá gạch ngang, `null` nếu không giảm giá. Đồng, số nguyên
     * @example 2000
     */
    compareAtPrice: number | null;
    /**
     * @description Giá vốn bình quân, đồng. Bộ kit là 0 vì giá vốn nằm ở các món bên trong. `null` nếu không có quyền `report.profit`
     * @example 812.5
     */
    avgCost: number | null;
    /**
     * Format: int32
     * @description Số lượng mua tối thiểu
     * @example 10
     */
    minOrderQty: number;
    /**
     * Format: int32
     * @description Số lượng phải là bội số của số này
     * @example 10
     */
    orderMultiple: number;
    /**
     * @description Kiểu đóng gói
     * @example Túi
     */
    packaging: string | null;
    /**
     * Format: int32
     * @description Số cái trong một gói
     * @example 100
     */
    packageQuantity: number | null;
    /**
     * Format: int32
     * @description Khối lượng, gram
     * @example 1
     */
    weightGram: number;
    /**
     * Format: int32
     * @description Dài, cm
     * @example 10
     */
    lengthCm: number | null;
    /**
     * Format: int32
     * @description Rộng, cm
     * @example 8
     */
    widthCm: number | null;
    /**
     * Format: int32
     * @description Cao, cm
     * @example 2
     */
    heightCm: number | null;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive: boolean;
    /** @description Bảng giá sỉ */
    priceTiers: AdminPriceTier[];
    /**
     * Format: int32
     * @description Đang có trong kho
     * @example 900
     */
    onHand: number;
    /**
     * Format: int32
     * @description Đơn hàng đang giữ
     * @example 40
     */
    reserved: number;
    /**
     * Format: int32
     * @description Số lượng bán được ngay
     * @example 860
     */
    available: number;
}
export interface AdminProduct {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Mã sản phẩm
     * @example 2N2222
     */
    code: string;
    /**
     * @description Tên
     * @example Transistor 2N2222 NPN
     */
    name: string;
    /**
     * @description Phần cuối của đường dẫn trang
     * @example transistor-2n2222-npn
     */
    slug: string;
    /**
     * Format: int64
     * @description Mã danh mục
     * @example 12
     */
    categoryId: number;
    /**
     * Format: int64
     * @description Mã thương hiệu
     * @example 3
     */
    brandId: number | null;
    /**
     * Format: int64
     * @description Mã nhóm thuế
     * @example 1
     */
    taxClassId: number;
    /**
     * @description Đơn vị tính
     * @example cái
     */
    unit: string;
    /**
     * @description `DRAFT` nháp, `ACTIVE` đang bán, `DISCONTINUED` ngừng bán
     * @example ACTIVE
     * @enum {string}
     */
    status: "DRAFT" | "ACTIVE" | "DISCONTINUED";
    /**
     * @description Mô tả ngắn
     * @example Transistor NPN 40V 600mA, vỏ TO-92
     */
    shortDescription: string | null;
    /**
     * @description Mô tả chi tiết, HTML đã lọc mã độc
     * @example <p>Transistor NPN dùng cho mạch khuếch đại và đóng cắt.</p>
     */
    descriptionHtml: string | null;
    /**
     * @description Từ khoá phụ để tìm
     * @example 2n2222a npn to92
     */
    searchKeywords: string | null;
    /**
     * Format: int32
     * @description Số tháng bảo hành, 0 là không bảo hành
     * @example 0
     */
    warrantyMonths: number;
    /**
     * @description Xuất xứ, mã nước 2 chữ theo ISO 3166
     * @example CN
     */
    originCountry: string | null;
    /**
     * @description Đạt chuẩn RoHS, `null` nếu chưa rõ
     * @example true
     */
    isRohs: boolean | null;
    /**
     * @description Vòng đời linh kiện: `ACTIVE` đang sản xuất, `NRND` không nên dùng cho thiết kế mới, `LAST_TIME_BUY` sắp ngừng, `OBSOLETE` đã ngừng
     * @example ACTIVE
     * @enum {string|null}
     */
    lifecycleStatus: "ACTIVE" | "NRND" | "LAST_TIME_BUY" | "OBSOLETE" | null;
    /**
     * @description Hiện ở trang chủ
     * @example false
     */
    isFeatured: boolean;
    /**
     * @description Tiêu đề cho Google
     * @example Transistor 2N2222 NPN TO-92
     */
    metaTitle: string | null;
    /**
     * @description Mô tả cho Google
     * @example Mua transistor 2N2222, có giá sỉ từ 100 cái.
     */
    metaDescription: string | null;
    /** @description Các lựa chọn */
    options: Option[];
    /** @description Các biến thể, luôn có ít nhất một */
    variants: AdminVariant[];
    /** @description Thông số kỹ thuật */
    specs: SpecInput[];
    /** @description Ảnh, ảnh đầu tiên là ảnh đại diện */
    images: ImageInput[];
    /** @description Datasheet, sơ đồ mạch, mã nguồn, video */
    documents: Document[];
    /**
     * Format: int32
     * @description Gửi lại số này khi lưu, để phát hiện người khác vừa sửa
     * @example 3
     */
    version: number;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /**
     * Format: date-time
     * @description Sửa lần cuối lúc
     * @example 2026-12-25T04:00:00Z
     */
    updatedAt: string;
    /**
     * @description Các nhãn, sửa ở `PUT /admin/products/{productId}/tags`
     * @example [
     *       "Bán chạy"
     *     ]
     */
    tags: string[];
    /** @description Hàng thay thế, phụ kiện, sửa ở `PUT /admin/products/{productId}/relations` */
    relations: RelatedProduct[];
    /**
     * @description `STANDARD` hàng thường, `BUNDLE` bộ kit. Đổi bằng `PUT /admin/products/{productId}/bundle-items`
     * @example STANDARD
     * @enum {string}
     */
    productType: "STANDARD" | "BUNDLE";
    /** @description Các món trong bộ kit, rỗng khi là hàng thường */
    bundleItems: BundlePart[];
}
export interface AdminProductRow {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Mã sản phẩm
     * @example 2N2222
     */
    code: string;
    /**
     * @description Tên
     * @example Transistor 2N2222 NPN
     */
    name: string;
    /**
     * Format: uri
     * @description Đường dẫn ảnh
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    imageUrl: string | null;
    /**
     * @description Tên danh mục
     * @example Transistor
     */
    categoryName: string;
    /**
     * @description Tên thương hiệu
     * @example onsemi
     */
    brandName: string | null;
    /**
     * Format: int32
     * @description Số biến thể
     * @example 1
     */
    variantCount: number;
    /**
     * Format: int64
     * @description Giá thấp nhất trong các biến thể. Đồng, số nguyên
     * @example 1500
     */
    priceFrom: number;
    /**
     * Format: int64
     * @description Giá cao nhất trong các biến thể. Đồng, số nguyên
     * @example 1500
     */
    priceTo: number;
    /**
     * Format: int32
     * @description Số lượng bán được ngay
     * @example 860
     */
    available: number;
    /**
     * @description `DRAFT` nháp, `ACTIVE` đang bán, `DISCONTINUED` ngừng bán
     * @example ACTIVE
     * @enum {string}
     */
    status: "DRAFT" | "ACTIVE" | "DISCONTINUED";
    /**
     * Format: date-time
     * @description Sửa lần cuối lúc
     * @example 2026-12-25T04:00:00Z
     */
    updatedAt: string;
}
export interface BulkProductPatch {
    /**
     * @description Danh sách mã
     * @example [
     *       15,
     *       88
     *     ]
     */
    ids: number[];
    /**
     * @description Trạng thái mới cho tất cả
     * @example ACTIVE
     * @enum {string}
     */
    status?: "DRAFT" | "ACTIVE" | "DISCONTINUED";
    /**
     * Format: int64
     * @description Danh mục mới cho tất cả
     * @example 12
     */
    categoryId?: number;
}
export interface ImageNamesRequest {
    /**
     * @description Tên file ảnh, kèm đuôi
     * @example [
     *       "DT-14W-1K.jpg",
     *       "DT-14W-1K_2.jpg"
     *     ]
     */
    names: string[];
}
export interface ImageMatch {
    /**
     * @description Tên file đã gửi
     * @example DT-14W-1K_2.jpg
     */
    name: string;
    /**
     * @description SKU sẽ nhận ảnh, `null` nếu không có SKU nào như tên file
     * @example DT-14W-1K
     */
    sku: string | null;
    /**
     * @description Tên sản phẩm
     * @example Điện trở 1/4W 1%
     */
    productName: string | null;
    /**
     * @description Tên biến thể, `null` nếu chỉ có một biến thể
     * @example 1 kΩ
     */
    variantName: string | null;
}
export interface BulkItemResult {
    /**
     * @description SKU, mã đơn hoặc tên file của dòng này
     * @example TR-2N2222
     */
    key: string;
    /**
     * @description Dòng này có thành công không
     * @example true
     */
    success: boolean;
    /**
     * @description Mã lỗi, chỉ có khi thất bại
     * @example INVALID_TRANSITION
     */
    code: ErrorCode | null;
    /**
     * @description Diễn giải lỗi, chỉ có khi thất bại
     * @example Đơn đã bị huỷ
     */
    message: string | null;
}
export interface BulkResult {
    /**
     * Format: int32
     * @description Số dòng thành công
     * @example 1
     */
    succeeded: number;
    /**
     * Format: int32
     * @description Số dòng lỗi
     * @example 0
     */
    failed: number;
    /** @description Kết quả từng dòng */
    results: BulkItemResult[];
}
export interface CategoryInput {
    /**
     * Format: int64
     * @description Mã mục cha, bỏ trống là mục gốc
     * @example 1
     */
    parentId?: number;
    /**
     * @description Tên danh mục
     * @example Transistor
     */
    name: string;
    /**
     * @description Slug, bỏ trống thì tự sinh từ tên. Khi sửa mà bỏ trống thì giữ slug cũ
     * @example transistor
     */
    slug?: string;
    /**
     * @description Mô tả
     * @example Transistor lưỡng cực, dòng nhỏ
     */
    description?: string;
    /**
     * Format: uri
     * @description Ảnh danh mục
     * @example https://res.cloudinary.com/demo/image/upload/categories/transistor.jpg
     */
    imageUrl?: string;
    /**
     * Format: int32
     * @description Thứ tự hiển thị, nhỏ đứng trước
     * @example 1
     */
    sortOrder?: number;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive?: boolean;
}
export interface BrandInput {
    /**
     * @description Tên thương hiệu
     * @example onsemi
     */
    name: string;
    /**
     * @description Slug, bỏ trống thì tự sinh từ tên. Khi sửa mà bỏ trống thì giữ slug cũ
     * @example onsemi
     */
    slug?: string;
    /**
     * Format: uri
     * @description Đường dẫn logo
     * @example https://res.cloudinary.com/demo/image/upload/brands/onsemi.png
     */
    logoUrl?: string;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive?: boolean;
}
export interface SpecDefInput {
    /**
     * @description Mã thông số, chữ thường và gạch dưới
     * @example dong_toi_da
     */
    code: string;
    /**
     * @description Tên thông số
     * @example Dòng tối đa
     */
    name: string;
    /**
     * @description Kiểu dữ liệu: `TEXT` chữ, `NUMBER` một số, `RANGE` khoảng số, `BOOLEAN` có/không
     * @example NUMBER
     * @enum {string}
     */
    dataType: "TEXT" | "NUMBER" | "RANGE" | "BOOLEAN";
    /**
     * @description Đơn vị của thông số
     * @example mA
     */
    unit?: string;
    /**
     * @description Có hiện trong bộ lọc không
     * @example true
     */
    isFilterable?: boolean;
}
export interface CategorySpecInput {
    /**
     * Format: int64
     * @description Mã thông số
     * @example 4
     */
    specId: number;
    /**
     * @description Bắt buộc nhập khi thêm sản phẩm thuộc danh mục này
     * @example false
     */
    isRequired: boolean;
    /**
     * Format: int32
     * @description Thứ tự hiển thị, nhỏ đứng trước
     * @example 1
     */
    sortOrder: number;
}
export interface CategorySpecsRequest {
    /** @description Thông số kỹ thuật */
    specs: CategorySpecInput[];
}
export interface TaxRate {
    /**
     * Format: date
     * @description Áp dụng từ ngày
     * @example 2027-01-01
     */
    validFrom: string;
    /**
     * @description Thuế suất, phần trăm
     * @example 10
     */
    ratePercent: number;
}
export interface TaxClass {
    /**
     * Format: int32
     * @description Mã nội bộ
     * @example 1
     */
    id: number;
    /**
     * @description Mã nhóm thuế
     * @example STANDARD
     */
    code: string;
    /**
     * @description Tên nhóm thuế
     * @example Hàng thuộc diện được giảm thuế GTGT
     */
    name: string;
    /**
     * @description Thuế suất hôm nay, phần trăm
     * @example 8
     */
    currentRate: number;
    /** @description Các mức theo thời gian */
    rates: TaxRate[];
}
export interface UploadSignatureRequest {
    /**
     * @description `PRODUCT_IMAGE` ảnh sản phẩm, `DOCUMENT` tài liệu, `REVIEW_IMAGE` ảnh đánh giá, `RETURN_IMAGE` ảnh trả hàng, `SUPPORT_IMAGE` ảnh gửi hỗ trợ, `AVATAR` ảnh đại diện
     * @example PRODUCT_IMAGE
     * @enum {string}
     */
    purpose: "PRODUCT_IMAGE" | "DOCUMENT" | "REVIEW_IMAGE" | "RETURN_IMAGE" | "SUPPORT_IMAGE" | "AVATAR";
    /**
     * @description Tên file
     * @example 2n2222.jpg
     */
    fileName: string;
    /**
     * @description Kiểu file
     * @example image/jpeg
     */
    contentType: string;
    /**
     * Format: int64
     * @description Dung lượng, byte
     * @example 245760
     */
    sizeBytes: number;
}
export interface UploadSignature {
    /**
     * Format: uri
     * @description Địa chỉ Cloudinary để gửi file tới bằng `POST` dạng `multipart/form-data`
     * @example https://api.cloudinary.com/v1_1/demo/image/upload
     */
    uploadUrl: string;
    /**
     * @description Các trường phải gửi kèm file, giữ nguyên không sửa
     * @example {
     *       "api_key": "123456789012345",
     *       "timestamp": "1798167600",
     *       "public_id": "products/2n2222",
     *       "signature": "bfd09f95f331f558cbd1320e67aa8d488770583e"
     *     }
     */
    fields: {
        [key: string]: string;
    };
    /**
     * Format: uri
     * @description Đường dẫn ảnh sau khi tải xong, dùng để lưu vào sản phẩm
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    publicUrl: string;
    /**
     * Format: date-time
     * @description Chữ ký hết hạn lúc
     * @example 2026-12-25T04:00:00Z
     */
    expiresAt: string;
}
export interface CustomerGroup {
    /**
     * Format: int64
     * @description Mã nhóm
     * @example 1
     */
    id: number;
    /**
     * @description Mã nhóm
     * @example DEALER
     */
    code: string;
    /**
     * @description Tên nhóm
     * @example Đại lý
     */
    name: string;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive: boolean;
    /**
     * Format: int64
     * @description Số khách trong nhóm
     * @example 8
     */
    customerCount: number;
}
export interface CustomerGroupInput {
    /**
     * @description Mã nhóm, không trùng
     * @example DEALER
     */
    code: string;
    /**
     * @description Tên nhóm
     * @example Đại lý
     */
    name: string;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive?: boolean;
}
export interface ImportJob {
    /**
     * Format: int64
     * @description Mã lần nhập
     * @example 44
     */
    id: number;
    /**
     * @description `PRODUCT` sản phẩm. Nhập phiếu mua hàng bằng Excel để sau
     * @example PRODUCT
     * @enum {string}
     */
    type: "PRODUCT";
    /**
     * @description `CREATE_ONLY` chỉ thêm mới, `UPSERT` có rồi thì cập nhật
     * @example UPSERT
     * @enum {string}
     */
    mode: "CREATE_ONLY" | "UPSERT";
    /**
     * Format: int64
     * @description Kho nhận tồn đầu kỳ, `null` nếu không chọn
     * @example 1
     */
    warehouseId: number | null;
    /**
     * @description Tên file đã tải lên
     * @example san-pham-thang-12.xlsx
     */
    fileName: string;
    /**
     * @description `UPLOADED` đã tải, `VALIDATING` đang kiểm tra, `VALIDATED` chờ xác nhận, `IMPORTING` đang nhập, `COMPLETED` xong, `FAILED` cả file không dùng được, `CANCELLED` đã huỷ
     * @example VALIDATED
     * @enum {string}
     */
    status: "UPLOADED" | "VALIDATING" | "VALIDATED" | "IMPORTING" | "COMPLETED" | "FAILED" | "CANCELLED";
    /**
     * @description Vì sao cả file bị từ chối, chỉ có khi `FAILED`
     * @example null
     */
    failureReason: string | null;
    /**
     * Format: int32
     * @description Tổng số dòng
     * @example 120
     */
    totalRows: number;
    /**
     * Format: int32
     * @description Trước khi xác nhận là số dòng đã kiểm tra, sau đó là số dòng đã nhập xong hoặc bị loại
     * @example 120
     */
    processedRows: number;
    /**
     * Format: int32
     * @description Số dòng không nhập được, gồm cả dòng đúng nhưng cùng sản phẩm với dòng sai
     * @example 2
     */
    errorRows: number;
    /**
     * Format: int32
     * @description Số dòng thêm mới. Trước khi xác nhận là số dự kiến
     * @example 100
     */
    createdCount: number;
    /**
     * Format: int32
     * @description Số dòng cập nhật. Trước khi xác nhận là số dự kiến
     * @example 18
     */
    updatedCount: number;
    /**
     * Format: int64
     * @description Trùng nội dung với lần đã nhập nào, `null` nếu không trùng. Chỉ để cảnh báo
     * @example null
     */
    duplicateOfJobId: number | null;
    /**
     * @description Người tạo
     * @example Trần Thị B
     */
    createdBy: string;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /**
     * Format: date-time
     * @description Xong lúc, `null` nếu chưa xong
     * @example null
     */
    finishedAt: string | null;
}
export interface CellError {
    /**
     * @description Tên cột bị lỗi, đúng như trong file
     * @example Giá bán
     */
    column: string;
    /**
     * @description Lỗi của ô này
     * @example "2,5k" không phải số nguyên
     */
    message: string;
}
export interface ImportRow {
    /**
     * Format: int32
     * @description Số dòng trong file Excel
     * @example 7
     */
    rowNo: number;
    /**
     * @description Mã sản phẩm
     * @example 2N2222
     */
    productCode: string | null;
    /**
     * @description SKU đọc được, `null` nếu để trống
     * @example TR-2N2222
     */
    sku: string | null;
    /**
     * @description `CREATE` thêm mới, `UPDATE` cập nhật, `SKIP` bỏ qua vì không có gì thay đổi, hoặc sản phẩm đã có mà chế độ là chỉ tạo mới, `null` nếu dòng lỗi
     * @example null
     * @enum {string|null}
     */
    action: "CREATE" | "UPDATE" | "SKIP" | null;
    /**
     * @description `PENDING` hợp lệ, `INVALID` có lỗi, `DONE` đã nhập, `FAILED` nhập lỗi
     * @example INVALID
     * @enum {string}
     */
    status: "PENDING" | "INVALID" | "DONE" | "FAILED";
    /** @description Lỗi của từng ô, rỗng là hợp lệ */
    errors: CellError[];
}
export interface WarehouseInput {
    /**
     * @description Mã kho, không trùng, tự viết hoa
     * @example HN01
     */
    code: string;
    /**
     * @description Tên kho
     * @example Kho Hà Nội
     */
    name: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone?: string | null;
    /**
     * Format: int32
     * @description Mã tỉnh/thành. Có thì phải có cả `wardId`
     * @example 1
     */
    provinceId?: number | null;
    /**
     * Format: int32
     * @description Mã phường/xã, phải thuộc `provinceId`
     * @example 11
     */
    wardId?: number | null;
    /**
     * @description Số nhà, tên đường
     * @example 1 Đường A
     */
    street?: string | null;
    /**
     * Format: int32
     * @description Để sau, cùng GHN
     * @example 885
     */
    ghnShopId?: number | null;
    /**
     * @description Kho xuất hàng cho đơn online. Luôn có đúng một kho: kho đầu tiên tự được chọn, chọn kho khác thì kho cũ thôi
     * @example true
     */
    isDefaultOnline?: boolean;
    /**
     * @description Cho khách tới lấy, khi đó phải có địa chỉ. Mặc định là không
     * @example true
     */
    allowPickup?: boolean;
    /**
     * @description Đang dùng hay đã tắt. Mặc định là đang dùng
     * @example true
     */
    isActive?: boolean;
}
export interface Warehouse {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 1
     */
    id: number;
    /**
     * @description Mã kho, không trùng, tự viết hoa
     * @example HN01
     */
    code: string;
    /**
     * @description Tên kho
     * @example Kho Hà Nội
     */
    name: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone: string | null;
    /**
     * Format: int32
     * @description Mã tỉnh/thành. Có thì phải có cả `wardId`
     * @example 1
     */
    provinceId: number | null;
    /**
     * Format: int32
     * @description Mã phường/xã, phải thuộc `provinceId`
     * @example 11
     */
    wardId: number | null;
    /**
     * @description Số nhà, tên đường
     * @example 1 Đường A
     */
    street: string | null;
    /**
     * Format: int32
     * @description Để sau, cùng GHN
     * @example 885
     */
    ghnShopId: number | null;
    /**
     * @description Kho xuất hàng cho đơn online. Luôn có đúng một kho: kho đầu tiên tự được chọn, chọn kho khác thì kho cũ thôi
     * @example true
     */
    isDefaultOnline: boolean;
    /**
     * @description Cho khách tới lấy. Mặc định là không
     * @example true
     */
    allowPickup: boolean;
    /**
     * @description Đang dùng hay đã tắt. Mặc định là đang dùng
     * @example true
     */
    isActive: boolean;
}
export interface InventoryRow {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * Format: int64
     * @description Mã kho
     * @example 1
     */
    warehouseId: number;
    /**
     * @description Mã hàng
     * @example TR-2N2222
     */
    sku: string;
    /**
     * @description Tên sản phẩm
     * @example Transistor 2N2222 NPN
     */
    productName: string;
    /**
     * @description Tên biến thể, `null` nếu chỉ có một biến thể
     * @example TO-92
     */
    variantName: string | null;
    /**
     * @description Mã kho
     * @example HN01
     */
    warehouseCode: string;
    /**
     * Format: int32
     * @description Đang có trong kho
     * @example 900
     */
    onHand: number;
    /**
     * Format: int32
     * @description Đơn hàng đang giữ
     * @example 40
     */
    reserved: number;
    /**
     * Format: int32
     * @description Số lượng bán được ngay
     * @example 860
     */
    available: number;
    /**
     * Format: int32
     * @description Đang về, theo các phiếu nhập còn nháp
     * @example 500
     */
    incoming: number;
    /**
     * Format: int32
     * @description Tồn xuống tới mức này thì báo sắp hết
     * @example 100
     */
    reorderPoint: number;
    /**
     * @description Vị trí trên kệ
     * @example A-03-12
     */
    binLocation: string | null;
    /**
     * @description Giá vốn bình quân, đồng. `null` nếu không có quyền `report.profit`
     * @example 812.5
     */
    avgCost: number | null;
    /**
     * Format: int32
     * @description Số lượng khách đặt ở kho này trong 30 ngày gần nhất, gồm cả món nằm trong bộ kit. Không tính đơn huỷ, đơn chờ thanh toán, hàng trả
     * @example 25
     */
    soldLast30Days: number;
}
export interface InventoryPatch {
    /**
     * Format: int32
     * @description Tồn xuống tới mức này thì báo sắp hết
     * @example 100
     */
    reorderPoint?: number | null;
    /**
     * @description Vị trí trên kệ. Gửi chuỗi rỗng là xoá
     * @example A-03-12
     */
    binLocation?: string | null;
}
export interface StockItem {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * @description Mã hàng của shop
     * @example TR-2N2222
     */
    sku: string;
    /**
     * @description Mã vạch trên bao bì
     * @example 8936012345678
     */
    barcode: string | null;
    /**
     * @description Tên sản phẩm
     * @example Transistor 2N2222 NPN
     */
    productName: string;
    /**
     * @description Tên biến thể, `null` nếu chỉ có một biến thể
     * @example TO-92
     */
    variantName: string | null;
    /**
     * Format: int32
     * @description Tồn thực tế ở kho đang chọn
     * @example 1200
     */
    onHand: number;
    /**
     * Format: int32
     * @description Bán được, tức là tồn trừ phần đơn hàng đang giữ
     * @example 1150
     */
    available: number;
    /**
     * @description Vị trí kệ ở kho đang chọn
     * @example A-03-12
     */
    binLocation: string | null;
    /**
     * Format: int32
     * @description Số lượng mua tối thiểu của món này. Trang tạo đơn tại quầy điền sẵn số này
     * @example 10
     */
    minOrderQty: number;
}
export interface StockLookupRequest {
    /**
     * Format: int64
     * @description Số tồn và vị trí kệ lấy ở kho này
     * @example 1
     */
    warehouseId: number;
    /**
     * @description SKU hoặc mã vạch, không phân biệt chữ hoa chữ thường
     * @example [
     *       "TR-2N2222",
     *       "8936012345678"
     *     ]
     */
    codes: string[];
}
export interface Movement {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Mã kho
     * @example HN01
     */
    warehouseCode: string;
    /**
     * @description Loại thay đổi: nhập, bán, chuyển kho, kiểm kho, trả hàng, huỷ
     * @example SALE_OUT
     * @enum {string}
     */
    type: "OPENING" | "PURCHASE_IN" | "SALE_OUT" | "RETURN_IN" | "TRANSFER_IN" | "TRANSFER_OUT" | "ADJUST" | "DISPOSAL";
    /**
     * Format: int32
     * @description Số lượng thay đổi, âm là xuất
     * @example -100
     */
    quantity: number;
    /**
     * Format: int32
     * @description Tồn sau thay đổi này
     * @example 800
     */
    balanceAfter: number;
    /**
     * Format: int64
     * @description Mã nội bộ của phiếu kho, để mở phiếu. `null` khi thay đổi do đơn hàng
     * @example 71
     */
    documentId: number | null;
    /**
     * @description Mã phiếu kho, `null` nếu do đơn hàng
     * @example null
     */
    documentCode: string | null;
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode: string | null;
    /**
     * @description Ghi chú, `null` nếu không có
     * @example null
     */
    note: string | null;
    /**
     * @description Người làm, `null` nếu hệ thống tự làm
     * @example Trần Thị B
     */
    createdBy: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface SupplierInput {
    /**
     * @description Mã nhà cung cấp, không trùng, tự viết hoa
     * @example NCC01
     */
    code: string;
    /**
     * @description Tên nhà cung cấp
     * @example Nhà cung cấp A
     */
    name: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone?: string | null;
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email?: string | null;
    /**
     * @description Địa chỉ
     * @example 1 Đường A, Phường B, Hà Nội
     */
    address?: string | null;
    /**
     * @description Mã số thuế
     * @example 0100000000
     */
    taxCode?: string | null;
    /**
     * @description Đang dùng hay đã tắt. Mặc định là đang dùng
     * @example true
     */
    isActive?: boolean;
}
export interface Supplier {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 1
     */
    id: number;
    /**
     * @description Mã nhà cung cấp, không trùng, tự viết hoa
     * @example NCC01
     */
    code: string;
    /**
     * @description Tên nhà cung cấp
     * @example Nhà cung cấp A
     */
    name: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone: string | null;
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string | null;
    /**
     * @description Địa chỉ
     * @example 1 Đường A, Phường B, Hà Nội
     */
    address: string | null;
    /**
     * @description Mã số thuế
     * @example 0100000000
     */
    taxCode: string | null;
    /**
     * @description Đang dùng hay đã tắt. Mặc định là đang dùng
     * @example true
     */
    isActive: boolean;
}
export interface StockDocItem {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * Format: int32
     * @description Số lượng, lớn hơn 0. Riêng kiểm kho là số đếm được, có thể bằng 0
     * @example 500
     */
    quantity: number;
    /**
     * Format: int64
     * @description Giá nhập một cái, bắt buộc với phiếu nhập, loại khác bỏ qua. Đồng, số nguyên
     * @example 800
     */
    unitCost?: number | null;
}
export interface StockDocInput {
    /**
     * @description `PURCHASE` nhập hàng, `TRANSFER` chuyển kho, `STOCKTAKE` kiểm kho, `DISPOSAL` xuất huỷ
     * @example PURCHASE
     * @enum {string}
     */
    type: "PURCHASE" | "TRANSFER" | "STOCKTAKE" | "DISPOSAL";
    /**
     * Format: int64
     * @description Kho nhập. Với chuyển kho là kho gửi đi, với kiểm kho là kho được kiểm
     * @example 1
     */
    warehouseId: number;
    /**
     * Format: int64
     * @description Kho nhận, bắt buộc và chỉ dùng khi chuyển kho
     * @example 2
     */
    toWarehouseId?: number | null;
    /**
     * Format: int64
     * @description Nhà cung cấp, bắt buộc và chỉ dùng khi nhập hàng
     * @example 1
     */
    supplierId?: number | null;
    /**
     * @description Số hoá đơn của nhà cung cấp, chỉ dùng khi nhập hàng
     * @example HD-0098
     */
    supplierInvoice?: string | null;
    /**
     * Format: date
     * @description Dự kiến hàng về, chỉ dùng khi nhập hàng
     * @example 2026-12-30
     */
    expectedAt?: string | null;
    /**
     * @description Ghi chú
     * @example Hàng về đợt 12
     */
    note?: string | null;
    /** @description Các dòng hàng, mỗi biến thể một dòng */
    items: StockDocItem[];
}
export interface StockDocLine {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * @description Mã hàng của shop
     * @example TR-2N2222
     */
    sku: string;
    /**
     * @description Tên sản phẩm
     * @example Transistor 2N2222 NPN
     */
    productName: string;
    /**
     * @description Tên biến thể, `null` nếu chỉ có một biến thể
     * @example TO-92
     */
    variantName: string | null;
    /**
     * Format: int32
     * @description Số lượng. Kiểm kho thì là số đếm được
     * @example 500
     */
    quantity: number;
    /**
     * Format: int32
     * @description Tồn trên hệ thống lúc ghi số đếm, `null` với loại phiếu khác. Hoàn tất thì tồn đổi đúng bằng `quantity - systemQty`
     * @example null
     */
    systemQty: number | null;
    /**
     * Format: int64
     * @description Giá nhập một cái, `null` với phiếu chuyển, kiểm và huỷ. Phiếu nhập thì cần quyền `inventory.write` hoặc `report.profit` mới thấy, phiếu tồn đầu kỳ thì cần `report.profit`, không có là `null`. Đồng, số nguyên
     * @example 800
     */
    unitCost: number | null;
}
export interface StockDoc {
    /**
     * Format: int64
     * @description Mã phiếu
     * @example 71
     */
    id: number;
    /**
     * @description Mã phiếu. `DK` tồn đầu kỳ, `PN` nhập, `CK` chuyển, `KK` kiểm, `XH` huỷ
     * @example PN-000071
     */
    code: string;
    /**
     * @description `OPENING` tồn đầu kỳ, `PURCHASE` nhập hàng, `TRANSFER` chuyển kho, `STOCKTAKE` kiểm kho, `DISPOSAL` xuất huỷ
     * @example PURCHASE
     * @enum {string}
     */
    type: "OPENING" | "PURCHASE" | "TRANSFER" | "STOCKTAKE" | "DISPOSAL";
    /**
     * @description `DRAFT` nháp, `COMPLETED` đã ghi sổ, `CANCELLED` đã huỷ
     * @example COMPLETED
     * @enum {string}
     */
    status: "DRAFT" | "COMPLETED" | "CANCELLED";
    /**
     * Format: int64
     * @description Mã kho
     * @example 1
     */
    warehouseId: number;
    /**
     * @description Mã kho, để hiện
     * @example HN01
     */
    warehouseCode: string;
    /**
     * Format: int64
     * @description Kho nhận, `null` nếu không phải chuyển kho
     * @example null
     */
    toWarehouseId: number | null;
    /**
     * @description Mã kho nhận, `null` nếu không phải chuyển kho
     * @example null
     */
    toWarehouseCode: string | null;
    /**
     * Format: int64
     * @description Mã nhà cung cấp, `null` nếu không phải phiếu nhập
     * @example 1
     */
    supplierId: number | null;
    /**
     * @description Tên nhà cung cấp
     * @example Nhà cung cấp A
     */
    supplierName: string | null;
    /**
     * @description Số hoá đơn của nhà cung cấp
     * @example HD-0098
     */
    supplierInvoice: string | null;
    /**
     * Format: int64
     * @description Tổng tiền phiếu nhập hoặc tồn đầu kỳ, loại khác là 0, `null` nếu người xem không được thấy giá. Đồng, số nguyên
     * @example 400000
     */
    totalAmount: number | null;
    /**
     * Format: date
     * @description Dự kiến hàng về
     * @example 2026-12-30
     */
    expectedAt: string | null;
    /**
     * @description Ghi chú, `null` nếu không có
     * @example Hàng về đợt 12
     */
    note: string | null;
    /** @description Các dòng hàng */
    items: StockDocLine[];
    /**
     * @description Người tạo
     * @example Trần Thị B
     */
    createdBy: string;
    /**
     * @description Người hoàn tất, `null` nếu chưa hoàn tất
     * @example Trần Thị B
     */
    completedBy: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /**
     * Format: date-time
     * @description Hoàn tất lúc
     * @example 2026-12-25T05:00:00Z
     */
    completedAt: string | null;
}
export interface StockDocRow {
    /**
     * Format: int64
     * @description Mã phiếu
     * @example 71
     */
    id: number;
    /**
     * @description Mã phiếu
     * @example PN-000071
     */
    code: string;
    /**
     * @description Loại phiếu
     * @example PURCHASE
     * @enum {string}
     */
    type: "OPENING" | "PURCHASE" | "TRANSFER" | "STOCKTAKE" | "DISPOSAL";
    /**
     * @description `DRAFT` nháp, `COMPLETED` đã ghi sổ, `CANCELLED` đã huỷ
     * @example COMPLETED
     * @enum {string}
     */
    status: "DRAFT" | "COMPLETED" | "CANCELLED";
    /**
     * @description Mã kho
     * @example HN01
     */
    warehouseCode: string;
    /**
     * @description Tên nhà cung cấp
     * @example Nhà cung cấp A
     */
    supplierName: string | null;
    /**
     * Format: int64
     * @description Tổng tiền phiếu nhập hoặc tồn đầu kỳ, loại khác là 0, `null` nếu người xem không được thấy giá. Đồng, số nguyên
     * @example 400000
     */
    totalAmount: number | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface AdminOrderRow {
    /**
     * @description Mã đơn
     * @example DH261225000001
     */
    code: string;
    /**
     * @description Trạng thái đơn
     * @example PENDING
     * @enum {string}
     */
    status: "PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
    /**
     * @description Tình trạng tiền: `UNPAID` chưa trả, `PAID` đã trả, `PARTIALLY_REFUNDED` hoàn một phần, `REFUNDED` hoàn hết
     * @example PAID
     * @enum {string}
     */
    paymentStatus: "UNPAID" | "PAID" | "PARTIALLY_REFUNDED" | "REFUNDED";
    /**
     * @description Cách thanh toán: `COD` trả khi nhận, `VNPAY`, `MOMO`, `BANK_TRANSFER` chuyển khoản, `CASH` tiền mặt tại cửa hàng
     * @example VNPAY
     * @enum {string}
     */
    paymentMethod: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
    /**
     * @description Tên khách
     * @example Nguyễn Văn A
     */
    customerName: string;
    /**
     * @description Số điện thoại khách
     * @example 0900000000
     */
    customerPhone: string;
    /**
     * Format: int64
     * @description Số tiền khách phải trả. Đồng, số nguyên
     * @example 157000
     */
    grandTotal: number;
    /**
     * Format: int32
     * @description Số dòng hàng
     * @example 1
     */
    itemCount: number;
    /**
     * @description Mã kho
     * @example HN01
     */
    warehouseCode: string;
    /**
     * Format: date-time
     * @description Thời điểm đặt
     * @example 2026-12-25T03:00:00Z
     */
    placedAt: string;
    /**
     * @description Việc cần chú ý, rỗng là bình thường: `NEEDS_REFUND` cần hoàn tiền, `PAYMENT_REVIEW` tiền cần kiểm tra hoặc khách trả thiếu, `DELIVERY_PROBLEM` giao lỗi, `CANCEL_REQUESTED` khách xin huỷ, `NEEDS_INVOICE` hàng đã giao đi mà chưa ghi số hoá đơn khách yêu cầu
     * @example [
     *       "CANCEL_REQUESTED"
     *     ]
     */
    flags: ("NEEDS_REFUND" | "PAYMENT_REVIEW" | "DELIVERY_PROBLEM" | "CANCEL_REQUESTED" | "NEEDS_INVOICE")[];
}
export interface AdminPayment {
    /**
     * Format: int64
     * @description Mã lần thanh toán
     * @example 501
     */
    id: number;
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode: string;
    /**
     * Format: int32
     * @description Lần thử thứ mấy
     * @example 1
     */
    attemptNo: number;
    /**
     * @description Kênh thanh toán
     * @example VNPAY
     * @enum {string}
     */
    provider: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
    /**
     * @description `PENDING` đang chờ, `SUCCEEDED` thành công, `FAILED` thất bại, `EXPIRED` quá hạn, `REVIEW` cần kiểm tra
     * @example SUCCEEDED
     * @enum {string}
     */
    status: "PENDING" | "SUCCEEDED" | "FAILED" | "EXPIRED" | "REVIEW";
    /**
     * Format: int64
     * @description Số tiền. Đồng, số nguyên
     * @example 157000
     */
    amount: number;
    /**
     * @description Mã giao dịch gửi sang cổng
     * @example DH261225000001P1
     */
    merchantRef: string;
    /**
     * @description Mã giao dịch của cổng
     * @example 14422574
     */
    providerTxnId: string | null;
    /**
     * @description Mã trả lời của cổng
     * @example 00
     */
    responseCode: string | null;
    /**
     * @description Diễn giải của cổng
     * @example Giao dịch thành công
     */
    responseMessage: string | null;
    /**
     * @description Ngân hàng khách dùng
     * @example NCB
     */
    bankCode: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /**
     * Format: date-time
     * @description Thời điểm đã trả tiền
     * @example 2026-12-25T03:04:10Z
     */
    paidAt: string | null;
}
export interface Refund {
    /**
     * Format: int64
     * @description Mã lệnh hoàn
     * @example 91
     */
    id: number;
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode: string;
    /**
     * Format: int64
     * @description Mã lần thanh toán được hoàn
     * @example 501
     */
    paymentId: number;
    /**
     * @description Khách đã trả bằng cách nào ở lần thanh toán đó
     * @example VNPAY
     * @enum {string}
     */
    provider: "COD" | "CASH" | "BANK_TRANSFER" | "VNPAY" | "MOMO";
    /**
     * Format: int64
     * @description Số tiền hoàn. Đồng, số nguyên
     * @example 13700
     */
    amount: number;
    /**
     * @description `GATEWAY` hoàn qua cổng, `MANUAL` nhân viên tự chuyển khoản
     * @example GATEWAY
     * @enum {string}
     */
    method: "GATEWAY" | "MANUAL";
    /**
     * @description `PENDING` chờ, `PROCESSING` cổng đang xử lý, `SUCCEEDED` đã hoàn, `FAILED` lỗi
     * @example PROCESSING
     * @enum {string}
     */
    status: "PENDING" | "PROCESSING" | "SUCCEEDED" | "FAILED";
    /**
     * @description Lý do hoàn
     * @example Hàng lỗi
     */
    reason: string;
    /**
     * @description Mã giao dịch hoàn tiền, của cổng hoặc trên sao kê. `null` nếu chưa có
     * @example null
     */
    reference: string | null;
    /**
     * @description Trả lời của cổng, ghi chú khi xác nhận, hoặc lý do bỏ lệnh. `null` nếu chưa có
     * @example null
     */
    responseMessage: string | null;
    /**
     * @description Người tạo
     * @example Trần Thị B
     */
    createdBy: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
    /**
     * Format: date-time
     * @description Có kết quả lúc nào, kể cả khi hỏng. `null` nếu chưa xong
     * @example null
     */
    completedAt: string | null;
}
export type AdminOrder = Order & {
    /**
     * Format: int64
     * @description Kho xuất hàng
     * @example 1
     */
    warehouseId: number;
    /**
     * @description Ghi chú nội bộ, khách không thấy, `null` nếu không có
     * @example null
     */
    internalNote: string | null;
    /**
     * @description Các trạng thái chuyển tới được
     * @example [
     *       "PACKED",
     *       "CANCELLED"
     *     ]
     */
    allowedTransitions: ("PENDING_PAYMENT" | "PENDING" | "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED")[];
    /** @description Mọi lần thử thanh toán, kèm mã của cổng */
    paymentAttempts: AdminPayment[];
    /**
     * @description Các lệnh hoàn tiền
     * @example []
     */
    refunds: Refund[];
    /**
     * Format: int64
     * @description Mã vận đơn đang dùng, để gọi `POST /admin/shipments/{id}/cancellation`. `null` nếu chưa tạo hoặc đã huỷ
     * @example 12
     */
    shipmentId: number | null;
    /**
     * Format: int64
     * @description Phí shop trả cho bên giao. `null` nếu không có quyền `report.profit`. Đồng, số nguyên
     * @example 14000
     */
    carrierFee: number | null;
    /**
     * Format: int64
     * @description Lợi nhuận gộp, `null` nếu không có quyền `report.profit`. Đồng, có thể âm
     * @example 45000
     */
    grossProfit: number | null;
    /**
     * Format: int32
     * @description Số món của đơn chưa có giá vốn, nên lợi nhuận gộp đang cao hơn thật. `null` khi `grossProfit` là `null`
     * @example 0
     */
    itemsWithoutCost: number | null;
    /**
     * Format: int32
     * @description Tổng cân nặng các món theo khai báo ở sản phẩm, chưa gồm hộp. Gam. Để điền sẵn vào form tạo vận đơn
     * @example 350
     */
    estimatedWeightGram: number;
    /**
     * Format: date-time
     * @description Khách xin huỷ lúc, `null` nếu không
     * @example null
     */
    cancelRequestedAt: string | null;
    /**
     * Format: int32
     * @description Gửi lại số này khi sửa, để phát hiện người khác vừa xử lý
     * @example 2
     */
    version: number;
};
export interface AdminOrderPatch {
    /** @description Địa chỉ giao mới, chỉ đổi được khi chưa giao. Phí ship giữ nguyên */
    shippingAddress?: ShippingAddress;
    /**
     * @description Ghi chú nội bộ, khách không thấy. Không gửi thì giữ nguyên, để trống thì xoá
     * @example Khách quen
     */
    internalNote?: string | null;
    /**
     * Format: int32
     * @description Số đã nhận lúc mở đơn
     * @example 2
     */
    version: number;
}
export interface AdminCreateOrder {
    /**
     * @description Đơn tới từ đâu, ghi vào đầu ghi chú nội bộ
     * @example Zalo
     */
    channelNote?: string;
    /** @description Các dòng hàng, mỗi biến thể một dòng */
    items: CartItemInput[];
    /**
     * @description `DELIVERY` giao tận nơi, `PICKUP` nhận tại cửa hàng
     * @example DELIVERY
     * @enum {string}
     */
    fulfillmentType: "DELIVERY" | "PICKUP";
    /**
     * Format: int64
     * @description Mã khách, bỏ trống là khách vãng lai
     * @example 7
     */
    customerId?: number;
    /**
     * @description Tên khách
     * @example Nguyễn Văn A
     */
    customerName: string;
    /**
     * @description Số điện thoại khách
     * @example 0900000000
     */
    customerPhone: string;
    /**
     * Format: email
     * @description Email khách
     * @example a@example.com
     */
    customerEmail?: string;
    /** @description Địa chỉ giao, bắt buộc khi `DELIVERY` */
    shippingAddress?: ShippingAddress;
    /**
     * Format: int64
     * @description Kho xuất hàng, hoặc cửa hàng khách đến lấy
     * @example 1
     */
    warehouseId: number;
    /**
     * @description Cách thanh toán: `COD` trả khi nhận, `VNPAY`, `MOMO`, `BANK_TRANSFER` chuyển khoản, `CASH` tiền mặt tại cửa hàng
     * @example VNPAY
     * @enum {string}
     */
    paymentMethod: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
    /**
     * @description Mã giảm giá
     * @example CHAO10K
     */
    couponCode?: string;
    /**
     * @description Ghi chú nội bộ, khách không thấy
     * @example Khách quen
     */
    internalNote?: string;
}
export interface TransitionRequest {
    /**
     * @description Trạng thái muốn chuyển tới
     * @example CONFIRMED
     * @enum {string}
     */
    to: "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "RETURNED";
    /**
     * @description Lý do, bắt buộc khi huỷ
     * @example Khách gọi xin huỷ
     */
    reason?: string;
    /**
     * Format: int32
     * @description Số đã nhận lúc mở đơn
     * @example 2
     */
    version?: number;
    /**
     * @description `true` là không gửi email và thông báo "mời tới lấy hàng" của bước `PACKED`. Dùng khi bán tại quầy, khách cầm hàng về ngay
     * @example false
     */
    quiet?: boolean;
}
export interface BulkTransitionRequest {
    /**
     * @description Các đơn cần chuyển
     * @example [
     *       "DH261225000001",
     *       "DH261225000002"
     *     ]
     */
    codes: string[];
    /**
     * @description Trạng thái muốn chuyển tới
     * @example CONFIRMED
     * @enum {string}
     */
    to: "CONFIRMED" | "PACKED";
}
export interface CreateShipmentRequest {
    /**
     * @description Bên giao: `SELF` shop tự giao, `GHN` để sau. Hiện chỉ nhận SELF. GHN để sau
     * @example SELF
     * @enum {string}
     */
    carrier: "GHN" | "SELF";
    /**
     * Format: int32
     * @description Khối lượng gói hàng, gram
     * @example 250
     */
    weightGram: number;
    /**
     * Format: int32
     * @description Dài, cm
     * @example 10
     */
    lengthCm?: number;
    /**
     * Format: int32
     * @description Rộng, cm
     * @example 8
     */
    widthCm?: number;
    /**
     * Format: int32
     * @description Cao, cm
     * @example 2
     */
    heightCm?: number;
    /**
     * Format: int64
     * @description Giá trị khai báo để đền bù. Đồng, số nguyên
     * @example 157000
     */
    insuranceValue?: number;
    /**
     * @description Mã vận đơn nhân viên tự nhập nếu gửi qua hãng nào đó
     * @example SHOP-000123
     */
    trackingCode?: string;
    /**
     * @description Dặn người giao
     * @example Gọi trước khi giao
     */
    note?: string;
}
export interface Shipment {
    /**
     * Format: int64
     * @description Mã vận đơn nội bộ
     * @example 61
     */
    id: number;
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode: string;
    /**
     * @description Bên giao: `SELF` shop tự giao, `GHN` để sau
     * @example SELF
     * @enum {string}
     */
    carrier: "GHN" | "SELF";
    /**
     * @description Mã vận đơn
     * @example SHOP-000123
     */
    trackingCode: string | null;
    /**
     * @description Trạng thái giao hàng
     * @example IN_TRANSIT
     * @enum {string}
     */
    status: "CREATED" | "PICKED" | "IN_TRANSIT" | "DELIVERING" | "DELIVERED" | "FAILED" | "RETURNING" | "RETURNED" | "CANCELLED" | "EXCEPTION";
    /**
     * @description Trạng thái phía hãng vận chuyển
     * @example null
     */
    carrierStatus: string | null;
    /**
     * Format: int64
     * @description Tiền thu hộ. Đồng, số nguyên
     * @example 0
     */
    codAmount: number;
    /**
     * Format: int64
     * @description Phí shop trả cho bên giao. `null` nếu không có quyền `report.profit`. Đồng, số nguyên
     * @example 14000
     */
    carrierFee: number | null;
    /**
     * Format: date-time
     * @description Hãng chuyển tiền thu hộ lúc. Để sau, cùng GHN
     * @example null
     */
    codSettledAt: string | null;
    /**
     * Format: date-time
     * @description Dự kiến giao tới
     * @example 2026-12-28T10:00:00Z
     */
    expectedDeliveryAt: string | null;
    /**
     * @description Lời dặn người giao
     * @example Gọi trước khi giao
     */
    note: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface CodSettlementRequest {
    /**
     * @description Danh sách mã vận đơn
     * @example [
     *       "SHOP-000123"
     *     ]
     */
    trackingCodes: string[];
    /**
     * Format: date-time
     * @description Ngày nhận tiền thu hộ
     * @example 2026-12-30T03:00:00Z
     */
    settledAt: string;
}
export interface ManualRefundConfirm {
    /**
     * Format: date-time
     * @description Thời điểm đã chuyển khoản
     * @example 2026-12-25T08:00:00Z
     */
    transferredAt: string;
    /**
     * @description Mã giao dịch ngân hàng, hoặc mã hoàn tiền thấy trên trang của cổng
     * @example FT26359000001
     */
    reference: string;
    /**
     * @description Ghi chú
     * @example Đã chuyển vào tài khoản khách
     */
    note?: string;
}
export interface CancelRefundRequest {
    /**
     * @description Vì sao bỏ lệnh hoàn
     * @example Khách đổi số tài khoản, tạo lại lệnh khác
     */
    reason: string;
}
export interface PaymentRejection {
    /**
     * @description Đã xem ở đâu mà biết không có tiền
     * @example Trang quản lý VNPAY báo giao dịch đã bị đảo
     */
    reason: string;
}
export interface ManualPaymentConfirm {
    /**
     * Format: date-time
     * @description Thời điểm nhận tiền
     * @example 2026-12-25T03:04:10Z
     */
    receivedAt: string;
    /**
     * Format: int64
     * @description Số tiền thật nhận, đồng. Bỏ trống là đúng bằng số phải trả. Lần thanh toán đang `REVIEW` thì bắt buộc. Thiếu thì đơn vẫn chờ trả nốt và có cờ `PAYMENT_REVIEW`, thừa thì có cờ `NEEDS_REFUND`. Đơn trả khi nhận phải nhận đủ
     * @example 157000
     */
    amount?: number;
    /**
     * @description Mã giao dịch ngân hàng, lưu bằng chữ hoa, hiện lại ở `providerTxnId`. Một mã không dùng được cho hai đơn
     * @example FT26359000001
     */
    reference?: string;
    /**
     * @description Ghi chú
     * @example Khách chuyển khoản, đã đối chiếu sao kê
     */
    note?: string;
}
export interface BankTransaction {
    /**
     * Format: int64
     * @description Mã giao dịch
     * @example 1201
     */
    id: number;
    /**
     * @description `SEPAY` tự báo, `MANUAL` nhập tay
     * @example MANUAL
     * @enum {string}
     */
    source: "SEPAY" | "MANUAL";
    /**
     * @description Số tài khoản
     * @example 0011000000001
     */
    accountNumber: string;
    /**
     * Format: int64
     * @description Số tiền. Đồng, số nguyên
     * @example 157000
     */
    amount: number;
    /**
     * @description Nội dung chuyển khoản
     * @example DH261225000001
     */
    content: string;
    /**
     * Format: date-time
     * @description Thời điểm giao dịch
     * @example 2026-12-25T03:04:10Z
     */
    transactedAt: string;
    /**
     * @description `UNMATCHED` chưa ghép đơn, `MATCHED` đã ghép, `IGNORED` bỏ qua
     * @example UNMATCHED
     * @enum {string}
     */
    status: "UNMATCHED" | "MATCHED" | "IGNORED";
    /**
     * @description Đơn đã ghép, `null` nếu chưa ghép
     * @example null
     */
    orderCode: string | null;
}
export interface BankMatchRequest {
    /**
     * @description `MATCH` ghép với `orderCode`, `IGNORE` bỏ qua
     * @example MATCH
     * @enum {string}
     */
    action: "MATCH" | "IGNORE";
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode?: string;
}
export interface ShippingRate {
    /**
     * Format: int32
     * @description Mã tỉnh áp dụng, `null` là mọi tỉnh còn lại
     * @example null
     */
    provinceId: number | null;
    /**
     * Format: int32
     * @description Áp dụng cho đơn nặng tới, gram. Đơn nặng hơn mức cao nhất của tỉnh thì không đặt được trên web
     * @example 2000
     */
    maxWeightGram: number;
    /**
     * Format: int64
     * @description Phí giao hàng. Đồng, số nguyên
     * @example 30000
     */
    fee: number;
    /**
     * Format: int32
     * @description Giao nhanh nhất, ngày
     * @example 2
     */
    minDays: number;
    /**
     * Format: int32
     * @description Giao chậm nhất, ngày, không nhỏ hơn `minDays`
     * @example 5
     */
    maxDays: number;
}
export interface ShippingRatesRequest {
    /** @description Toàn bộ các mức theo tỉnh và cân nặng, phải có ít nhất một mức cho các tỉnh còn lại */
    rates: ShippingRate[];
}
export interface CreateRefundRequest {
    /**
     * Format: int64
     * @description Mã lần thanh toán được hoàn
     * @example 501
     */
    paymentId: number;
    /**
     * Format: int64
     * @description Số tiền hoàn. Không vượt số đã trả ở lần thanh toán đó, cũng không vượt số cửa hàng còn nợ khách. Đồng, số nguyên
     * @example 13700
     */
    amount: number;
    /**
     * @description `GATEWAY` hoàn qua cổng, chỉ với VNPAY và MoMo. `MANUAL` nhân viên tự chuyển khoản, xong thì xác nhận
     * @example GATEWAY
     * @enum {string}
     */
    method: "GATEWAY" | "MANUAL";
    /**
     * @description Lý do hoàn
     * @example Hàng lỗi
     */
    reason: string;
    /**
     * @description Mã yêu cầu trả hàng liên quan
     * @example TH261228001
     */
    returnCode?: string;
}
export interface ReturnDecision {
    /**
     * @description `APPROVE` duyệt, `REJECT` từ chối
     * @example APPROVE
     * @enum {string}
     */
    decision: "APPROVE" | "REJECT";
    /**
     * @description Hướng xử lý: `REFUND` hoàn tiền, `REPLACE` đổi mới và `REPAIR` sửa để sau. Bắt buộc khi APPROVE. Hiện chỉ nhận REFUND. REPLACE và REPAIR để sau
     * @example REFUND
     * @enum {string}
     */
    resolution?: "REFUND" | "REPLACE" | "REPAIR";
    /**
     * @description Giải thích cho khách, bắt buộc khi từ chối. Từ chối được cả khi đã duyệt mà khách không gửi hàng
     * @example Đủ điều kiện trả
     */
    staffNote?: string;
}
export interface ReturnReceiptItem {
    /**
     * Format: int64
     * @description Mã dòng hàng trong đơn
     * @example 301
     */
    orderItemId: number;
    /**
     * Format: int32
     * @description Số còn tốt, nhập lại kho
     * @example 8
     */
    receivedQuantity: number;
    /**
     * Format: int32
     * @description Số bị hỏng, vẫn hoàn tiền nhưng không nhập lại kho. Tốt cộng hỏng không vượt số khách xin trả
     * @example 2
     */
    damagedQuantity: number;
}
export interface ReturnReceipt {
    /** @description Các dòng hàng */
    items: ReturnReceiptItem[];
}
export interface CouponInput {
    /**
     * @description Mã khách nhập, không trùng. 3 tới 30 ký tự gồm chữ không dấu, số, `-`, `_`. Gõ chữ thường thì server viết hoa
     * @example CHAO10K
     */
    code: string;
    /**
     * @description Tên nội bộ
     * @example Chào khách mới
     */
    name: string;
    /**
     * @description `PERCENT` theo phần trăm, `FIXED` số tiền cố định, `FREE_SHIPPING` miễn phí ship
     * @example FIXED
     * @enum {string}
     */
    discountType: "PERCENT" | "FIXED" | "FREE_SHIPPING";
    /**
     * Format: int64
     * @description Phần trăm (1 tới 100) hoặc số tiền, tuỳ `discountType`. Với `FREE_SHIPPING` thì gửi 0
     * @example 10000
     */
    discountValue: number;
    /**
     * Format: int64
     * @description Giảm tối đa, dùng với `PERCENT` và `FREE_SHIPPING`. Đồng, số nguyên
     * @example null
     */
    maxDiscount?: number | null;
    /**
     * Format: int64
     * @description Đơn tối thiểu. Đồng, số nguyên
     * @example 100000
     */
    minOrderAmount?: number;
    /**
     * Format: int32
     * @description Tổng số lượt dùng, `null` là không giới hạn
     * @example 500
     */
    usageLimit?: number | null;
    /**
     * Format: int32
     * @description Mỗi khách dùng tối đa, `null` là không giới hạn
     * @example 1
     */
    perUserLimit?: number | null;
    /**
     * Format: int64
     * @description Chỉ cho nhóm khách này, `null` là mọi khách
     * @example null
     */
    customerGroupId?: number | null;
    /**
     * @description Chỉ cho đơn đầu tiên
     * @example false
     */
    firstOrderOnly?: boolean;
    /**
     * @description Hiện công khai cho khách thấy
     * @example true
     */
    isPublic?: boolean;
    /**
     * Format: date-time
     * @description Thời điểm bắt đầu
     * @example 2026-12-25T17:00:00Z
     */
    startsAt: string;
    /**
     * Format: date-time
     * @description Thời điểm kết thúc
     * @example 2026-12-31T17:00:00Z
     */
    endsAt: string;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive?: boolean;
    /**
     * @description Chỉ áp dụng cho các danh mục này và danh mục con của chúng. Cả hai danh sách đều rỗng là áp dụng toàn shop
     * @example []
     */
    categoryIds?: number[];
    /**
     * @description Chỉ áp dụng cho các sản phẩm này
     * @example []
     */
    productIds?: number[];
}
export type Coupon = WithRequired<CouponInput, "maxDiscount" | "minOrderAmount" | "usageLimit" | "perUserLimit" | "customerGroupId" | "firstOrderOnly" | "isPublic" | "isActive" | "categoryIds" | "productIds"> & {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 5
     */
    id: number;
    /**
     * Format: int32
     * @description Đã dùng bao nhiêu lượt
     * @example 37
     */
    usedCount: number;
};
export interface PublicCoupon {
    /**
     * @description Mã khách nhập
     * @example CHAO10K
     */
    code: string;
    /**
     * @description `PERCENT` theo phần trăm, `FIXED` số tiền cố định, `FREE_SHIPPING` miễn phí ship
     * @example FIXED
     * @enum {string}
     */
    discountType: "PERCENT" | "FIXED" | "FREE_SHIPPING";
    /**
     * Format: int64
     * @description Phần trăm hoặc số tiền, tuỳ `discountType`
     * @example 10000
     */
    discountValue: number;
    /**
     * Format: int64
     * @description Giảm tối đa, `null` là không có trần. Đồng, số nguyên
     * @example null
     */
    maxDiscount: number | null;
    /**
     * Format: int64
     * @description Đơn tối thiểu. Đồng, số nguyên
     * @example 100000
     */
    minOrderAmount: number;
    /**
     * @description Chỉ cho đơn đầu tiên
     * @example false
     */
    firstOrderOnly: boolean;
    /**
     * @description Tên các danh mục, sản phẩm mà mã áp dụng, ví dụ "Điện trở, Tụ điện và 2 mục khác". `null` là áp dụng cho mọi món
     * @example Điện trở, Tụ điện
     */
    appliesTo: string | null;
    /**
     * Format: date-time
     * @description Dùng được tới lúc này
     * @example 2026-12-31T17:00:00Z
     */
    endsAt: string;
}
export interface CustomerRow {
    /**
     * Format: int64
     * @description Mã khách
     * @example 7
     */
    id: number;
    /**
     * @description Họ tên
     * @example Nguyễn Văn A
     */
    fullName: string;
    /**
     * Format: email
     * @description Email
     * @example a@example.com
     */
    email: string | null;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone: string | null;
    /**
     * Format: int64
     * @description Mã nhóm khách, `null` là khách lẻ
     * @example 2
     */
    customerGroupId: number | null;
    /**
     * @description Nhóm khách
     * @example Đại lý
     */
    groupName: string | null;
    /**
     * Format: int32
     * @description Số đơn đã đặt, không tính đơn đã huỷ
     * @example 4
     */
    orderCount: number;
    /**
     * Format: int64
     * @description Tổng tiền các đơn đã giao, trừ phần đã hoàn. Đồng, số nguyên
     * @example 1250000
     */
    totalSpent: number;
    /**
     * Format: date-time
     * @description Đơn gần nhất
     * @example 2026-12-25T03:00:00Z
     */
    lastOrderAt: string | null;
    /**
     * @description `ACTIVE` bình thường, `LOCKED` bị khoá
     * @example ACTIVE
     * @enum {string}
     */
    status: "ACTIVE" | "LOCKED";
    /**
     * @description Đã bật 2FA chưa
     * @example false
     */
    mfaEnabled: boolean;
    /**
     * Format: int32
     * @description Số điểm tích luỹ đang có
     * @example 500
     */
    pointBalance: number;
}
export interface CustomerPatch {
    /**
     * Format: int64
     * @description Nhóm khách mới, `0` là bỏ khỏi nhóm. Không gửi thì giữ nguyên
     * @example 1
     */
    customerGroupId?: number;
    /**
     * @description `ACTIVE` mở khoá, `LOCKED` khoá và đăng xuất mọi thiết bị
     * @example ACTIVE
     * @enum {string}
     */
    status?: "ACTIVE" | "LOCKED";
}
export interface StaffInput {
    /**
     * @description Họ tên
     * @example Trần Thị B
     */
    fullName: string;
    /**
     * Format: email
     * @description Email đăng nhập, nhận thư đặt mật khẩu. Không dùng được email đã có tài khoản khách
     * @example b@example.com
     */
    email: string;
    /**
     * @description Số điện thoại
     * @example 0900000000
     */
    phone?: string;
    /**
     * @description Mã các vai trò, ít nhất một
     * @example [
     *       2
     *     ]
     */
    roleIds: number[];
}
export interface Staff {
    /**
     * Format: int64
     * @description Mã nhân viên
     * @example 3
     */
    id: number;
    /**
     * @description Họ tên
     * @example Trần Thị B
     */
    fullName: string;
    /**
     * Format: email
     * @description Email đăng nhập
     * @example b@example.com
     */
    email: string;
    /**
     * @description Số điện thoại, nhân viên tự sửa ở `PATCH /me`
     * @example 0900000000
     */
    phone: string | null;
    /**
     * @description Mã các vai trò, để điền sẵn form sửa
     * @example [
     *       2
     *     ]
     */
    roleIds: number[];
    /**
     * @description Tên các vai trò, cùng thứ tự với `roleIds`
     * @example [
     *       "Nhân viên bán hàng"
     *     ]
     */
    roles: string[];
    /**
     * @description `ACTIVE` bình thường, `LOCKED` bị khoá
     * @example ACTIVE
     * @enum {string}
     */
    status: "ACTIVE" | "LOCKED";
    /**
     * Format: date-time
     * @description Đăng nhập gần nhất
     * @example 2026-12-25T01:00:00Z
     */
    lastLoginAt: string | null;
    /**
     * @description Đã bật 2FA chưa. Chưa bật thì không vào được trang quản trị
     * @example true
     */
    mfaEnabled: boolean;
}
export interface StaffPatch {
    /**
     * @description Họ tên
     * @example Trần Thị B
     */
    fullName?: string;
    /**
     * @description `ACTIVE` mở khoá, `LOCKED` khoá và đăng xuất mọi thiết bị
     * @example ACTIVE
     * @enum {string}
     */
    status?: "ACTIVE" | "LOCKED";
    /**
     * @description Mã các vai trò, ít nhất một
     * @example [
     *       2
     *     ]
     */
    roleIds?: number[];
}
export interface Role {
    /**
     * Format: int32
     * @description Mã vai trò
     * @example 2
     */
    id: number;
    /**
     * @description Mã vai trò
     * @example SALES
     */
    code: string;
    /**
     * @description Tên vai trò
     * @example Nhân viên bán hàng
     */
    name: string;
    /**
     * @description Mã các quyền
     * @example [
     *       "order.read",
     *       "order.process"
     *     ]
     */
    permissions: string[];
}
export interface Permission {
    /**
     * @description Mã quyền
     * @example order.read
     */
    code: string;
    /**
     * @description Tên quyền
     * @example Xem đơn hàng
     */
    name: string;
}
export interface RolePermissionsRequest {
    /**
     * @description Toàn bộ quyền của vai trò, thay cho danh sách cũ
     * @example [
     *       "order.read",
     *       "order.process"
     *     ]
     */
    permissions: string[];
}
export interface PolicyInput {
    /**
     * @description `TERMS` điều khoản, `PRIVACY` bảo mật, `PAYMENT` thanh toán, `SHIPPING` giao hàng, `RETURN` đổi trả, `WARRANTY` bảo hành, `DISPLAY_RANKING` cách xếp hạng, `COMPLAINT` khiếu nại
     * @example TERMS
     * @enum {string}
     */
    type: "TERMS" | "PRIVACY" | "PAYMENT" | "SHIPPING" | "RETURN" | "WARRANTY" | "DISPLAY_RANKING" | "COMPLAINT";
    /**
     * @description Tiêu đề
     * @example Điều khoản sử dụng
     */
    title: string;
    /**
     * @description Nội dung HTML, backend lọc mã độc trước khi lưu
     * @example <p>Nội dung.</p>
     */
    contentHtml: string;
    /**
     * Format: date-time
     * @description Bắt đầu có hiệu lực. Bỏ trống là có hiệu lực ngay. Không nhận thời điểm đã qua, chỉ hẹn trước được tối đa 1 năm
     * @example 2027-01-01T00:00:00Z
     */
    effectiveFrom?: string;
}
export interface AuditLog {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * Format: int64
     * @description Mã người thực hiện, để lọc các việc khác của người này
     * @example 3
     */
    actorId: number | null;
    /**
     * @description Người thực hiện, `null` là hệ thống
     * @example Trần Thị B
     */
    actor: string | null;
    /**
     * @description Việc đã làm
     * @example PRODUCT_PRICE_CHANGED
     */
    action: string;
    /**
     * @description Loại đối tượng bị thay đổi
     * @example PRODUCT
     */
    entityType: string;
    /**
     * Format: int64
     * @description Mã đối tượng
     * @example 15
     */
    entityId: number | null;
    /**
     * @description Tên để người đọc nhận ra đối tượng, như mã đơn, tên khách, mã phiếu kho. `null` khi dòng nhật ký không ghi lại tên
     * @example DH261226000012
     */
    entityName: string | null;
    /**
     * @description Giá trị trước khi đổi
     * @example {
     *       "variants": [
     *         {
     *           "sku": "2N2222-TO92",
     *           "price": 1600
     *         }
     *       ]
     *     }
     */
    before: {
        [key: string]: unknown;
    } | null;
    /**
     * @description Giá trị sau khi đổi
     * @example {
     *       "variants": [
     *         {
     *           "sku": "2N2222-TO92",
     *           "price": 1500
     *         }
     *       ]
     *     }
     */
    after: {
        [key: string]: unknown;
    } | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export type AdminTicketRow = TicketSummary & {
    /**
     * @description Nhân viên phụ trách, `null` là chưa ai nhận
     * @example Trần Thị B
     */
    assigneeName: string | null;
};
export type AdminTicket = Ticket & {
    /**
     * @description Số điện thoại khách để lại
     * @example 0900000000
     */
    contactPhone: string | null;
    /**
     * Format: int64
     * @description Mã khách, `null` là khách vãng lai
     * @example 7
     */
    customerId: number | null;
    /**
     * Format: int64
     * @description Mã nhân viên phụ trách
     * @example 3
     */
    assignedTo: number | null;
    /**
     * @description Tên nhân viên phụ trách
     * @example Trần Thị B
     */
    assigneeName: string | null;
};
export interface TicketPatch {
    /**
     * @description `OPEN` mở lại, `ANSWERED` đã trả lời, `CLOSED` đóng
     * @example CLOSED
     * @enum {string}
     */
    status?: "OPEN" | "ANSWERED" | "CLOSED";
    /**
     * Format: int64
     * @description Mã nhân viên phụ trách, phải có quyền `support.handle`. `0` là bỏ người phụ trách. Không gửi thì giữ nguyên
     * @example 3
     */
    assignedTo?: number;
    /**
     * Format: int64
     * @description `id` của tin nhắn cuối cùng đang hiện trên trang. Nên gửi khi đóng yêu cầu: khách vừa nhắn thêm mà trang chưa thấy thì trả 409 `VERSION_CONFLICT`
     * @example 15
     */
    lastMessageId?: number;
}
export interface DashboardTodo {
    /**
     * Format: int32
     * @description Đơn chờ xác nhận
     * @example 5
     */
    toConfirm: number;
    /**
     * Format: int32
     * @description Đơn chờ đóng gói
     * @example 3
     */
    toPack: number;
    /**
     * Format: int32
     * @description Đơn khách xin huỷ, chờ shop trả lời
     * @example 1
     */
    cancelRequests: number;
    /**
     * Format: int32
     * @description Đơn giao có vấn đề
     * @example 1
     */
    deliveryProblems: number;
    /**
     * Format: int32
     * @description Đơn cần hoàn tiền
     * @example 1
     */
    toRefund: number;
    /**
     * Format: int32
     * @description Giao dịch cần kiểm tra
     * @example 0
     */
    paymentReview: number;
    /**
     * Format: int32
     * @description Yêu cầu trả hàng chờ xử lý
     * @example 2
     */
    returns: number;
    /**
     * Format: int32
     * @description Biến thể sắp hết hàng
     * @example 14
     */
    lowStock: number;
    /**
     * Format: int32
     * @description Yêu cầu hỗ trợ chưa trả lời
     * @example 2
     */
    openTickets: number;
    /**
     * Format: int32
     * @description Tiền vào chưa ghép được đơn. Để sau, cùng SePay
     * @example 0
     */
    unmatchedBankTransactions: number;
}
export interface Metric {
    /**
     * Format: int64
     * @description Giá trị kỳ này. Đồng, có thể âm
     * @example 12500000
     */
    value: number;
    /**
     * Format: int64
     * @description Giá trị kỳ trước. Đồng, có thể âm
     * @example 10000000
     */
    previous: number;
    /**
     * @description Tăng giảm so với kỳ trước, phần trăm
     * @example 25
     */
    changePercent: number | null;
}
export interface DashboardSummary {
    /** @description Doanh thu thuần, đã gồm VAT: tiền hàng đã giao trừ giảm giá và hàng trả */
    netRevenue: Metric;
    /** @description Số đơn đã giao. Đơn khách trả lại hết thì không tính */
    deliveredOrders: Metric;
    /** @description Giá trị trung bình một đơn */
    averageOrderValue: Metric;
    /** @description Lợi nhuận gộp: doanh thu chưa VAT trừ giá vốn, tính cả hàng trả về bị hỏng. `null` nếu không có quyền `report.profit` */
    grossProfit: Metric | null;
    /**
     * Format: int32
     * @description Số dòng hàng đã bán mà chưa có giá vốn, nên lợi nhuận gộp đang cao hơn thật. `null` nếu không có quyền `report.profit`
     * @example 0
     */
    itemsWithoutCost: number | null;
    /**
     * Format: date-time
     * @description Kỳ trước bắt đầu từ lúc này
     * @example 2026-11-05T17:00:00Z
     */
    previousFrom: string;
    /**
     * Format: date-time
     * @description Kỳ trước tính tới trước lúc này
     * @example 2026-11-30T17:00:00Z
     */
    previousTo: string;
}
export interface RevenuePoint {
    /**
     * Format: date
     * @description Ngày đầu của đoạn (ngày, tuần, tháng), giờ Việt Nam. Đoạn đầu chưa trọn thì là ngày đầu của khoảng đang xem
     * @example 2026-12-25
     */
    day: string;
    /**
     * Format: int64
     * @description Doanh thu thuần trong đoạn. Đồng, có thể âm
     * @example 410000
     */
    netRevenue: number;
    /**
     * Format: int64
     * @description Doanh thu của đoạn cùng thứ tự trong kỳ so sánh. Kỳ so sánh dài hơn thì phần thừa cộng vào điểm cuối. Đồng, có thể âm
     * @example 380000
     */
    previousNetRevenue: number;
}
export interface TopProduct {
    /**
     * Format: int64
     * @description Mã sản phẩm
     * @example 15
     */
    productId: number;
    /**
     * @description Tên sản phẩm
     * @example Transistor 2N2222 NPN
     */
    name: string;
    /**
     * Format: int32
     * @description Số lượng
     * @example 100
     */
    quantity: number;
    /**
     * Format: int64
     * @description Doanh thu thuần. Đồng, có thể âm
     * @example 12500000
     */
    netRevenue: number;
}
export interface PaymentShare {
    /**
     * @description Cách thanh toán: `COD` trả khi nhận, `VNPAY`, `MOMO`, `BANK_TRANSFER` chuyển khoản, `CASH` tiền mặt tại cửa hàng
     * @example VNPAY
     * @enum {string}
     */
    method: "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER" | "CASH";
    /**
     * Format: int32
     * @description Số đơn
     * @example 42
     */
    orders: number;
    /**
     * @description Tỷ lệ theo số đơn, phần trăm
     * @example 58.3
     */
    percent: number;
    /**
     * Format: int64
     * @description Doanh thu thuần của các đơn đó. Đồng
     * @example 7250000
     */
    amount: number;
}
export interface RevenueRow {
    /**
     * @description Ngày `2026-12-25`, tuần `2026-W52`, tháng `2026-12`, quý `2026-Q4`, năm `2026`, mã sản phẩm, mã danh mục, mã thương hiệu (`0` là không có thương hiệu), hoặc cách thanh toán. `null` ở dòng tổng
     * @example 2026-12-25
     */
    key: string | null;
    /**
     * @description Tên sản phẩm, danh mục hoặc thương hiệu, `null` với các cách chia khác
     * @example Transistor 2N2222 NPN
     */
    name: string | null;
    /**
     * Format: int32
     * @description Số đơn. Một đơn có nhiều sản phẩm nằm ở nhiều dòng, nên cộng các dòng có thể lớn hơn dòng tổng
     * @example 12
     */
    orders: number;
    /**
     * Format: int64
     * @description Số lượng khách giữ lại
     * @example 340
     */
    quantity: number;
    /**
     * Format: int64
     * @description Tiền hàng trước giảm giá. Đồng
     * @example 12900000
     */
    goodsAmount: number;
    /**
     * Format: int64
     * @description Mã giảm giá và điểm đã chia cho các món. Đồng
     * @example 250000
     */
    discount: number;
    /**
     * Format: int64
     * @description Giá trị hàng khách trả lại. Đồng
     * @example 150000
     */
    returned: number;
    /**
     * Format: int64
     * @description Doanh thu thuần, đã gồm VAT. Đồng
     * @example 12500000
     */
    netRevenue: number;
    /**
     * Format: int64
     * @description Doanh thu của chính dòng này trong kỳ so sánh, `0` nếu kỳ đó chưa bán. Ở dòng tổng là doanh thu cả kỳ so sánh. Đồng
     * @example 11800000
     */
    previousNetRevenue: number;
    /**
     * Format: int64
     * @description Doanh thu thuần chưa VAT. Đồng
     * @example 11574074
     */
    netBeforeTax: number;
    /**
     * Format: int64
     * @description Giá vốn, gồm cả hàng trả về bị hỏng. `null` nếu không có quyền `report.profit`
     * @example 8100000
     */
    cost: number | null;
    /**
     * Format: int64
     * @description Lợi nhuận gộp, có thể âm. `null` nếu không có quyền `report.profit`
     * @example 3474074
     */
    profit: number | null;
    /**
     * Format: int32
     * @description Số dòng hàng đã bán mà chưa có giá vốn, nên lợi nhuận gộp của dòng này đang cao hơn thật. `null` nếu không có quyền `report.profit`
     * @example 0
     */
    itemsWithoutCost: number | null;
}
export interface RevenueReport {
    /** @description Chỉ gồm những dòng có đơn đã giao */
    rows: RevenueRow[];
    /** @description Tổng cả kỳ */
    total: RevenueRow;
}
export interface ProductTrend {
    /**
     * Format: int64
     * @description Mã sản phẩm
     * @example 15
     */
    productId: number;
    /**
     * @description Tên sản phẩm
     * @example Cảm biến DHT22
     */
    name: string;
    /**
     * Format: int32
     * @description Số lượng đặt trong kỳ này
     * @example 21
     */
    quantity: number;
    /**
     * Format: int32
     * @description Số lượng đặt trong kỳ so sánh
     * @example 13
     */
    previousQuantity: number;
    /**
     * @description Tăng giảm, phần trăm. `null` nếu kỳ so sánh không bán cái nào
     * @example 61.5
     */
    changePercent: number | null;
    /**
     * @description 8 số: lượng bán từng đoạn 7 ngày, cũ trước mới sau, đoạn cuối kết thúc ở ngày cuối đang xem (không quá hôm nay)
     * @example [
     *       3,
     *       4,
     *       2,
     *       5,
     *       6,
     *       4,
     *       8,
     *       9
     *     ]
     */
    weekly: number[];
}
export interface ProductTrends {
    /** @description Bán nhiều hơn kỳ so sánh, đứng đầu là tăng mạnh nhất */
    rising: ProductTrend[];
    /** @description Bán ít hơn kỳ so sánh, đứng đầu là giảm mạnh nhất */
    falling: ProductTrend[];
    /**
     * Format: date-time
     * @description Kỳ so sánh bắt đầu từ lúc này
     * @example 2026-10-31T17:00:00Z
     */
    previousFrom: string;
    /**
     * Format: date-time
     * @description Kỳ so sánh tính tới trước lúc này
     * @example 2026-11-25T17:00:00Z
     */
    previousTo: string;
}
export interface IdleItem {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * @description Mã hàng
     * @example TR-2N2222
     */
    sku: string;
    /**
     * @description Tên sản phẩm
     * @example Transistor 2N2222 NPN
     */
    productName: string;
    /**
     * @description Tên biến thể, `null` nếu chỉ có một
     * @example TO-92
     */
    variantName: string | null;
    /**
     * Format: int32
     * @description Số đang nằm trong kho
     * @example 120
     */
    onHand: number;
    /**
     * Format: int64
     * @description Tiền đang đọng: số tồn × giá vốn. `null` nếu không có quyền `report.profit`
     * @example 1500000
     */
    value: number | null;
    /**
     * Format: date-time
     * @description Lần cuối có người đặt, `null` là chưa lần nào
     * @example 2026-09-01T03:00:00Z
     */
    lastSoldAt: string | null;
}
export interface InventoryReport {
    /**
     * Format: int32
     * @description Số ngày đã dùng để lọc hàng đọng
     * @example 60
     */
    days: number;
    /**
     * Format: int64
     * @description Giá trị cả kho theo giá vốn. `null` nếu không có quyền `report.profit`
     * @example 85000000
     */
    stockValue: number | null;
    /**
     * Format: int32
     * @description Số loại hàng còn tồn mà chưa có giá vốn, nên giá trị tồn đang thấp hơn thật. `null` nếu không có quyền `report.profit`
     * @example 0
     */
    itemsWithoutCost: number | null;
    /**
     * Format: int64
     * @description Tổng tiền đọng ở hàng trong danh sách. `null` nếu không có quyền `report.profit`
     * @example 12000000
     */
    idleValue: number | null;
    /** @description Hàng đọng, đọng nhiều tiền nhất đứng trên. Không có quyền `report.profit` thì xếp theo số tồn */
    idleItems: IdleItem[];
}
export interface CustomerMonth {
    /**
     * @description Tháng
     * @example 2026-12
     */
    month: string;
    /**
     * Format: int32
     * @description Khách mua lần đầu trong tháng này
     * @example 52
     */
    newCustomers: number;
    /**
     * Format: int32
     * @description Khách đã mua từ tháng trước đó
     * @example 31
     */
    returningCustomers: number;
}
export interface CustomerReport {
    /** @description Mỗi tháng trong khoảng một dòng, kể cả tháng không có đơn */
    months: CustomerMonth[];
    /**
     * Format: int32
     * @description Số khách có mua trong khoảng
     * @example 180
     */
    customers: number;
    /**
     * Format: int32
     * @description Trong đó đã mua từ hai đơn trở lên, tính tới hết ngày cuối
     * @example 47
     */
    repeatCustomers: number;
    /**
     * @description Tỷ lệ mua lại, phần trăm. `null` nếu không có khách nào
     * @example 26.1
     */
    repeatPercent: number | null;
}
export interface ReturnReasonCount {
    /**
     * @description Lý do trả: hàng lỗi, giao nhầm, không đúng mô tả, đổi ý, khác
     * @example DEFECTIVE
     * @enum {string}
     */
    reason: "DEFECTIVE" | "WRONG_ITEM" | "NOT_AS_DESCRIBED" | "CHANGED_MIND" | "OTHER";
    /**
     * Format: int32
     * @description Số yêu cầu trả hàng với lý do này
     * @example 7
     */
    count: number;
}
export interface OrderHour {
    /**
     * Format: int32
     * @description Thứ trong tuần: 1 là thứ Hai, 7 là Chủ nhật
     * @example 6
     */
    weekday: number;
    /**
     * Format: int32
     * @description Giờ trong ngày, 0 tới 23, giờ Việt Nam
     * @example 20
     */
    hour: number;
    /**
     * Format: int32
     * @description Số đơn đặt vào ô này
     * @example 14
     */
    orders: number;
}
export interface OrderReport {
    /**
     * Format: int32
     * @description Số đơn đặt trong khoảng, không kể đơn chờ thanh toán
     * @example 420
     */
    orders: number;
    /**
     * Format: int32
     * @description Trong đó đã huỷ
     * @example 21
     */
    cancelledOrders: number;
    /**
     * @description Tỷ lệ huỷ, phần trăm. `null` nếu không có đơn
     * @example 5
     */
    cancelPercent: number | null;
    /**
     * @description Tỷ lệ huỷ của kỳ so sánh. `null` nếu kỳ đó không có đơn
     * @example 6.2
     */
    previousCancelPercent: number | null;
    /**
     * Format: int32
     * @description Số đơn đã giao tới khách
     * @example 380
     */
    deliveredOrders: number;
    /**
     * Format: int32
     * @description Trong đó có yêu cầu trả hàng không bị từ chối
     * @example 9
     */
    returnedOrders: number;
    /**
     * @description Tỷ lệ trả, phần trăm. `null` nếu chưa giao đơn nào
     * @example 2.4
     */
    returnPercent: number | null;
    /**
     * @description Tỷ lệ trả của kỳ so sánh. `null` nếu kỳ đó chưa giao đơn nào
     * @example 3.1
     */
    previousReturnPercent: number | null;
    /** @description Số yêu cầu trả theo lý do, nhiều nhất đứng trên. Chỉ có lý do đã gặp */
    returnReasons: ReturnReasonCount[];
    /** @description Số đơn theo thứ và giờ đặt. Chỉ có ô có đơn */
    hours: OrderHour[];
}
export interface CouponRow {
    /**
     * Format: int64
     * @description Mã số của mã giảm giá
     * @example 3
     */
    couponId: number;
    /**
     * @description Mã khách gõ
     * @example SINHVIEN10
     */
    code: string;
    /**
     * @description Tên mã
     * @example Giảm 10% cho sinh viên
     */
    name: string;
    /**
     * Format: int32
     * @description Số đơn đã giao có dùng mã
     * @example 24
     */
    uses: number;
    /**
     * Format: int64
     * @description Tiền đã giảm cho các đơn đó, gồm cả tiền giảm phí ship. Đồng
     * @example 860000
     */
    discountAmount: number;
    /**
     * Format: int64
     * @description Doanh thu thuần của các đơn đó, sau giảm giá, không gồm phí ship. Đồng
     * @example 7400000
     */
    netRevenue: number;
}
export interface CouponReport {
    /** @description Mỗi mã một dòng */
    coupons: CouponRow[];
    /**
     * Format: int32
     * @description Số đơn đã giao không dùng mã
     * @example 310
     */
    ordersWithoutCoupon: number;
    /**
     * Format: int64
     * @description Doanh thu trung bình một đơn không dùng mã, 0 nếu không có đơn nào. Đồng
     * @example 205000
     */
    averageOrderValueWithoutCoupon: number;
}
export interface ProductRelation {
    /**
     * Format: int64
     * @description Mã sản phẩm liên quan
     * @example 21
     */
    relatedProductId: number;
    /**
     * @description `ALTERNATIVE` hàng thay thế, `ACCESSORY` phụ kiện
     * @example ALTERNATIVE
     * @enum {string}
     */
    type: "ALTERNATIVE" | "ACCESSORY";
    /**
     * Format: int32
     * @description Thứ tự hiển thị, nhỏ đứng trước
     * @example 1
     */
    sortOrder: number;
}
export interface RelatedProduct {
    /**
     * Format: int64
     * @description Mã sản phẩm liên quan
     * @example 21
     */
    relatedProductId: number;
    /**
     * @description `ALTERNATIVE` hàng thay thế, `ACCESSORY` phụ kiện
     * @example ALTERNATIVE
     * @enum {string}
     */
    type: "ALTERNATIVE" | "ACCESSORY";
    /**
     * Format: int32
     * @description Thứ tự hiển thị, nhỏ đứng trước
     * @example 1
     */
    sortOrder: number;
    /**
     * @description Mã sản phẩm của shop
     * @example BC547
     */
    code: string;
    /**
     * @description Tên sản phẩm
     * @example Transistor BC547 NPN
     */
    name: string;
}
export interface Tag {
    /**
     * @description Tên nhãn
     * @example Bán chạy
     */
    name: string;
    /**
     * @description Dùng để lọc ở `GET /products?tag=`
     * @example ban-chay
     */
    slug: string;
}
export interface RelationsRequest {
    /** @description Danh sách sản phẩm liên quan, thay cho toàn bộ danh sách đang có */
    relations: ProductRelation[];
}
export interface TagsRequest {
    /**
     * @description Các nhãn, mỗi nhãn tối đa 60 ký tự, thay cho toàn bộ nhãn đang có. Khác nhau mỗi dấu hay chữ hoa thì vẫn là một nhãn
     * @example [
     *       "Bán chạy"
     *     ]
     */
    tags: string[];
}
export interface BundleItem {
    /**
     * Format: int64
     * @description Mã biến thể của bộ kit, thuộc sản phẩm này
     * @example 90
     */
    bundleVariantId: number;
    /**
     * Format: int64
     * @description Mã biến thể thành phần, không được là bộ kit khác
     * @example 15
     */
    componentVariantId: number;
    /**
     * Format: int32
     * @description Số lượng trong một bộ
     * @example 5
     */
    quantity: number;
}
export interface BundlePart {
    /**
     * Format: int64
     * @description Mã biến thể của bộ kit
     * @example 90
     */
    bundleVariantId: number;
    /**
     * Format: int64
     * @description Mã biến thể thành phần
     * @example 15
     */
    componentVariantId: number;
    /**
     * Format: int32
     * @description Số lượng trong một bộ
     * @example 5
     */
    quantity: number;
    /**
     * @description Mã SKU của món bên trong
     * @example TR-2N2222
     */
    sku: string;
    /**
     * @description Tên của món bên trong
     * @example Transistor 2N2222 NPN 40V 0.6A TO-92
     */
    name: string;
    /**
     * @description Tên biến thể, `null` khi sản phẩm chỉ có một loại
     * @example null
     */
    variantName: string | null;
    /**
     * @description Đường dẫn trang của món bên trong, `null` khi món đó không có trang riêng cho khách
     * @example transistor-2n2222-npn-to-92
     */
    slug: string | null;
}
export interface BundleRequest {
    /** @description Mọi thành phần của mọi biến thể */
    items: BundleItem[];
}
export interface RedirectInput {
    /**
     * @description Đường dẫn cũ
     * @example /san-pham/2n2222
     */
    oldPath: string;
    /**
     * @description Đường dẫn mới
     * @example /san-pham/transistor-2n2222-npn
     */
    newPath: string;
}
export interface Redirect {
    /**
     * @description Đường dẫn cũ
     * @example /san-pham/2n2222
     */
    oldPath: string;
    /**
     * @description Đường dẫn mới. Luôn là đích cuối, không cần tra tiếp
     * @example /san-pham/transistor-2n2222-npn
     */
    newPath: string;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface RedirectTarget {
    /**
     * @description Đường dẫn mới
     * @example /san-pham/transistor-2n2222-npn
     */
    newPath: string;
}
export interface ArticleCategory {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Tên nhóm bài
     * @example Hướng dẫn
     */
    name: string;
    /**
     * @description Slug nhóm bài
     * @example huong-dan
     */
    slug: string;
}
export interface ArticleCategoryInput {
    /**
     * @description Tên nhóm bài
     * @example Hướng dẫn
     */
    name: string;
    /**
     * @description Slug nhóm bài
     * @example huong-dan
     */
    slug?: string;
}
export interface AdminArticleRow {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 15
     */
    id: number;
    /**
     * @description Tiêu đề bài
     * @example Cách chọn transistor
     */
    title: string;
    /**
     * @description Slug bài viết
     * @example cach-chon-transistor
     */
    slug: string;
    /**
     * @description `DRAFT` nháp, `PUBLISHED` đã đăng
     * @example PUBLISHED
     * @enum {string}
     */
    status: "DRAFT" | "PUBLISHED";
    /**
     * Format: date-time
     * @description Sửa lần cuối lúc
     * @example 2026-12-25T04:00:00Z
     */
    updatedAt: string;
}
export interface AdminReview {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 402
     */
    id: number;
    /**
     * @description Tên sản phẩm lúc mua
     * @example Transistor 2N2222 NPN
     */
    productName: string;
    /**
     * @description Mã đơn hàng
     * @example DH261225000001
     */
    orderCode: string;
    /**
     * @description Tên người viết
     * @example Nguyễn Văn A
     */
    authorName: string;
    /**
     * Format: int32
     * @description Số sao, 1 tới 5
     * @example 5
     */
    rating: number;
    /**
     * @description Nhận xét, `null` nếu chỉ chấm sao
     * @example Hàng đúng mô tả, giao nhanh.
     */
    content: string | null;
    /**
     * @description Ảnh kèm theo, lấy từ API tải ảnh
     * @example [
     *       "https://res.cloudinary.com/demo/image/upload/returns/1.jpg"
     *     ]
     */
    imageUrls: string[];
    /**
     * @description `PENDING` chờ duyệt, `APPROVED` đang hiện, `HIDDEN` đã ẩn
     * @example PENDING
     * @enum {string}
     */
    status: "PENDING" | "APPROVED" | "HIDDEN";
    /**
     * @description Trả lời của shop, `null` nếu chưa có
     * @example Cảm ơn bạn!
     */
    shopReply: string | null;
    /**
     * Format: date-time
     * @description Thời điểm tạo
     * @example 2026-12-25T03:00:00Z
     */
    createdAt: string;
}
export interface ReviewModeration {
    /**
     * @description `APPROVED` cho hiện, `HIDDEN` ẩn đi
     * @example APPROVED
     * @enum {string}
     */
    status: "APPROVED" | "HIDDEN";
    /**
     * @description Trả lời của shop, `null` nếu chưa có
     * @example Cảm ơn bạn!
     */
    shopReply?: string | null;
}
export interface ArticleInput {
    /**
     * Format: int64
     * @description Mã nhóm bài
     * @example 1
     */
    categoryId: number;
    /**
     * @description Tiêu đề bài
     * @example Cách chọn transistor
     */
    title: string;
    /**
     * @description Slug, bỏ trống thì tự sinh từ tiêu đề
     * @example cach-chon-transistor
     */
    slug?: string;
    /**
     * @description Tóm tắt
     * @example Hướng dẫn chọn transistor cho người mới
     */
    summary?: string | null;
    /**
     * @description Nội dung HTML đã lọc mã độc
     * @example <p>Nội dung.</p>
     */
    contentHtml: string;
    /**
     * Format: uri
     * @description Ảnh thu nhỏ
     * @example https://res.cloudinary.com/demo/image/upload/articles/1.jpg
     */
    thumbnailUrl?: string | null;
    /**
     * @description `DRAFT` nháp, `PUBLISHED` đã đăng
     * @example PUBLISHED
     * @enum {string}
     */
    status: "DRAFT" | "PUBLISHED";
    /**
     * @description Mã các sản phẩm liên quan
     * @example [
     *       15
     *     ]
     */
    productIds?: number[];
}
export interface BannerInput {
    /**
     * @description Vị trí: `HOME_HERO` đầu trang chủ, `HOME_SIDE` cạnh trang chủ, `CATEGORY_TOP` đầu trang danh mục
     * @example HOME_HERO
     * @enum {string}
     */
    position: "HOME_HERO" | "HOME_SIDE" | "CATEGORY_TOP";
    /**
     * @description Tiêu đề, dùng làm mô tả ảnh
     * @example Giảm giá cuối năm
     */
    title: string;
    /**
     * Format: uri
     * @description Đường dẫn ảnh
     * @example https://res.cloudinary.com/demo/image/upload/products/2n2222.jpg
     */
    imageUrl: string;
    /**
     * @description Bấm vào thì mở trang nào
     * @example /danh-muc/transistor
     */
    linkUrl?: string | null;
    /**
     * Format: int32
     * @description Thứ tự hiển thị, nhỏ đứng trước
     * @example 1
     */
    sortOrder?: number;
    /**
     * Format: date-time
     * @description Thời điểm bắt đầu
     * @example 2026-12-25T17:00:00Z
     */
    startsAt?: string | null;
    /**
     * Format: date-time
     * @description Thời điểm kết thúc
     * @example 2026-12-31T17:00:00Z
     */
    endsAt?: string | null;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive?: boolean;
}
export type AdminArticle = WithRequired<ArticleInput, "slug" | "summary" | "thumbnailUrl" | "productIds"> & {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 31
     */
    id: number;
};
export type AdminBanner = WithRequired<BannerInput, "linkUrl" | "sortOrder" | "startsAt" | "endsAt" | "isActive"> & {
    /**
     * Format: int64
     * @description Mã nội bộ
     * @example 6
     */
    id: number;
};
export interface FlashSaleItemInput {
    /**
     * Format: int64
     * @description Mã biến thể
     * @example 15
     */
    variantId: number;
    /**
     * Format: int64
     * @description Giá bán trong flash sale. Đồng, số nguyên
     * @example 990
     */
    salePrice: number;
    /**
     * Format: int32
     * @description Tổng số suất
     * @example 50
     */
    quantityLimit: number;
    /**
     * Format: int32
     * @description Mỗi đơn được mua tối đa, `null` là không giới hạn
     * @example 10
     */
    maxPerOrder?: number | null;
}
export interface FlashSaleInput {
    /**
     * @description Tên đợt
     * @example Flash sale cuối năm
     */
    name: string;
    /**
     * Format: date-time
     * @description Thời điểm bắt đầu
     * @example 2026-12-25T17:00:00Z
     */
    startsAt: string;
    /**
     * Format: date-time
     * @description Thời điểm kết thúc
     * @example 2026-12-31T17:00:00Z
     */
    endsAt: string;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive?: boolean;
    /** @description Các dòng hàng */
    items: FlashSaleItemInput[];
}
export interface PointAdjustment {
    /**
     * Format: int32
     * @description Số điểm, âm là trừ, khác 0
     * @example 137
     */
    points: number;
    /**
     * @description Vì sao cộng hoặc trừ, khách cũng đọc được
     * @example Bù điểm do lỗi đơn trước
     */
    note: string;
}
export interface AdminCategory {
    /**
     * Format: int64
     * @description Mã danh mục
     * @example 12
     */
    id: number;
    /**
     * Format: int64
     * @description Mã mục cha, `null` là mục gốc
     * @example 1
     */
    parentId: number | null;
    /**
     * @description Tên danh mục
     * @example Transistor
     */
    name: string;
    /**
     * @description Slug danh mục
     * @example transistor
     */
    slug: string;
    /**
     * @description Mô tả
     * @example Transistor lưỡng cực, dòng nhỏ
     */
    description: string | null;
    /**
     * Format: uri
     * @description Đường dẫn ảnh
     * @example https://res.cloudinary.com/demo/image/upload/categories/transistor.jpg
     */
    imageUrl: string | null;
    /**
     * Format: int32
     * @description Thứ tự hiển thị, nhỏ đứng trước
     * @example 1
     */
    sortOrder: number;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive: boolean;
    /**
     * Format: int64
     * @description Số sản phẩm nằm ngay trong danh mục này, không tính danh mục con
     * @example 42
     */
    productCount: number;
    /**
     * @description Danh mục con
     * @example [
     *       {
     *         "id": 31,
     *         "parentId": 12,
     *         "name": "MOSFET",
     *         "slug": "mosfet",
     *         "description": null,
     *         "imageUrl": null,
     *         "sortOrder": 1,
     *         "isActive": true,
     *         "productCount": 8,
     *         "children": []
     *       }
     *     ]
     */
    children: AdminCategory[];
}
export interface AdminBrand {
    /**
     * Format: int64
     * @description Mã thương hiệu
     * @example 3
     */
    id: number;
    /**
     * @description Tên thương hiệu
     * @example onsemi
     */
    name: string;
    /**
     * @description Slug thương hiệu
     * @example onsemi
     */
    slug: string;
    /**
     * Format: uri
     * @description Đường dẫn logo
     * @example https://res.cloudinary.com/demo/image/upload/brands/onsemi.png
     */
    logoUrl: string | null;
    /**
     * @description Đang dùng hay đã tắt
     * @example true
     */
    isActive: boolean;
    /**
     * Format: int64
     * @description Số sản phẩm của thương hiệu
     * @example 42
     */
    productCount: number;
}
