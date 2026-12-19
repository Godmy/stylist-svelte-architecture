export interface SlotStylistSchema {
	databases?: readonly { id: string; title: string }[];
	databaseId?: string;
	/** Current database structure in the ERD text dialect, supplied by the host. */
	value?: string;
	/**
	 * URL answering `{ databases, databaseId, value }`; once loaded it replaces those props. Choosing
	 * another database requests `src?database=<id>` again.
	 */
	src?: string;
}
