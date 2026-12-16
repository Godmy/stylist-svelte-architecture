export interface SlotStylistSchema {
	databases: readonly { id: string; title: string }[];
	databaseId: string;
	/** Current database structure in the ERD text dialect, supplied by the host. */
	value: string;
}
