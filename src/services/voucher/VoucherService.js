export function createVoucherService({

    getAll,

    create,

    update,

    remove,

}) {

    return {

        async getAll() {

            return await getAll();

        },

        async create(data) {

            return await create(data);

        },

        async update(id, data) {

            return await update(id, data);

        },

        async remove(id) {

            return await remove(id);

        },

    };

}